
using Microsoft.EntityFrameworkCore;
using CareerPilot.API.Data;
using CareerPilot.API.DTOs.Dashboard;
using CareerPilot.API.Interfaces;

namespace CareerPilot.API.Services;

public class DashboardService : IDashboardService
{
    private readonly ApplicationDbContext _context;

    public DashboardService(ApplicationDbContext context)
    {
        _context = context;
    }


    public async Task<DashboardDataDto> GetDashboardAsync(int userId)
    {
        var user = await _context.AppUsers
            .FirstOrDefaultAsync(u => u.Id == userId);

        if (user == null)
        {
            throw new KeyNotFoundException("User not found.");
        }

        var totalSkills = await _context.UserSkills
            .CountAsync(us => us.UserId == userId);

        var latestResume = await _context.Resumes
            .Where(r => r.UserId == userId)
            .OrderByDescending(r => r.UploadedAt)
            .FirstOrDefaultAsync();

        var latestAnalysis = latestResume == null
            ? null
            : await _context.ResumeAnalyses
                .Where(a => a.ResumeId == latestResume.Id)
                .OrderByDescending(a => a.CreatedAt)
                .FirstOrDefaultAsync();

        var jobMatches = await _context.JobMatches
            .Where(jm => jm.UserId == userId)
            .ToListAsync();

        var latestJobMatches = await _context.JobMatches
            .Where(jm => jm.UserId == userId)
            .Include(jm => jm.Job)
            .OrderByDescending(jm => jm.CreatedAt)
            .ToListAsync();

        var topMissingSkills = latestJobMatches
            .GroupBy(jm => jm.JobId)
            .Select(g => g.First())
            .SelectMany(jm =>
                System.Text.Json.JsonSerializer
                    .Deserialize<List<string>>(jm.MissingSkills)
                ?? new List<string>())
            .GroupBy(skill => skill, StringComparer.OrdinalIgnoreCase)
            .OrderByDescending(g => g.Count())
            .ThenBy(g => g.Key)
            .Take(5)
            .Select(g => g.Key)
            .ToList();

        var completedInterviews = await _context.InterviewSessions
            .Where(s => s.UserId == userId && s.CompletedAt != null)
            .ToListAsync();



        var allJobMatches = await _context.JobMatches
            .Where(jm => jm.UserId == userId)
            .Include(jm => jm.Job)
                .ThenInclude(j => j.JobSkills)
            .OrderByDescending(jm => jm.CreatedAt)
            .ToListAsync();

        var recommendedJobs = allJobMatches
            .GroupBy(jm => jm.JobId)
            .Select(g => g.First())
            .OrderByDescending(jm => jm.MatchPercentage)
            .Take(5)
            .ToList();


        var recommendedJobDtos = recommendedJobs.Select(jm =>
        {
            var matchedSkills = System.Text.Json.JsonSerializer
                .Deserialize<List<string>>(jm.MatchedSkills) ?? new List<string>();

            return new DashboardRecommendedJobDto
            {
                Id = jm.JobId.ToString(),
                Title = jm.Job.Title,
                CompanyName = jm.Job.CompanyName,
                MatchPercentage = jm.MatchPercentage,
                MatchedSkillsCount = matchedSkills.Count,
                RequiredSkillsCount = jm.Job.JobSkills.Count
            };
        }).ToList();

        var totalAvailableSkills = await _context.Skills.CountAsync();

        var skillsReadiness = totalAvailableSkills > 0
            ? (double)totalSkills / totalAvailableSkills * 100
            : 0;

        var resumeReadiness = latestAnalysis != null ? 100.0 : 0.0;

        var interviewReadiness = completedInterviews
            .Where(s => s.Score.HasValue)
            .Select(s => s.Score!.Value)
            .DefaultIfEmpty()
            .Average() * 10;

        return new DashboardDataDto
        {
            StudentName = user.FullName,
            TotalSkills = totalSkills,

            ResumeAnalysisStatus = latestResume == null
                ? "Not Uploaded"
                : latestAnalysis == null
                    ? "Pending Analysis"
                    : "Analyzed",

            LatestResumeId = latestResume?.Id.ToString(),

            AverageJobMatchPercentage = jobMatches.Count > 0
                ? Math.Round(jobMatches.Average(jm => jm.MatchPercentage), 2)
                : null,

            CompletedMockInterviews = completedInterviews.Count,

            AverageInterviewScore = completedInterviews
                .Where(s => s.Score.HasValue)
                .Select(s => s.Score!.Value)
                .DefaultIfEmpty()
                .Average() is var average && completedInterviews.Any(s => s.Score.HasValue)
                    ? Math.Round(average, 2)
                    : null,

            ReadinessScore = Math.Round(
                (skillsReadiness + resumeReadiness + interviewReadiness) / 3,
                2
            ),

            TopMissingSkills = topMissingSkills,
            
            RecommendedJobs = recommendedJobDtos,
        };
    }



    public async Task<List<DashboardActivityDto>> GetRecentActivityAsync(int userId)
    {
        var resumeActivities = await _context.Resumes
            .Where(r => r.UserId == userId)
            .Select(r => new DashboardActivityDto
            {
                Id = "resume-" + r.Id,
                Type = "resume",
                Title = "Resume Uploaded",
                Description = r.FileName,
                Timestamp = r.UploadedAt
            })
            .ToListAsync();

        var interviewActivities = await _context.InterviewSessions
            .Where(s => s.UserId == userId && s.CompletedAt != null)
            .Select(s => new DashboardActivityDto
            {
                Id = "interview-" + s.Id,
                Type = "interview",
                Title = "Mock Interview Completed",
                Description = s.Topic.Name + " - " + s.Difficulty,
                Timestamp = s.CompletedAt!.Value
            })
            .ToListAsync();

        var skillActivities = await _context.UserSkills
            .Where(us => us.UserId == userId)
            .Select(us => new DashboardActivityDto
            {
                Id = "skill-" + us.Id,
                Type = "skill",
                Title = "Skill Added",
                Description = us.Skill.Name,
                Timestamp = us.CreatedAt
            })
            .ToListAsync();

        var jobActivities = await _context.JobMatches
            .Where(jm => jm.UserId == userId)
            .Select(jm => new DashboardActivityDto
            {
                Id = "job-" + jm.Id,
                Type = "job",
                Title = "Job Match Generated",
                Description = jm.Job.Title,
                Timestamp = jm.CreatedAt
            })
            .ToListAsync();

        return resumeActivities
            .Concat(interviewActivities)
            .Concat(skillActivities)
            .Concat(jobActivities)
            .OrderByDescending(a => a.Timestamp)
            .Take(5)
            .ToList();
    }



    public async Task<List<DashboardProgressPointDto>> GetProgressHistoryAsync(int userId)
    {
        var interviews = await _context.InterviewSessions
            .Where(s => s.UserId == userId
                        && s.CompletedAt != null
                        && s.Score.HasValue)
            .Include(s => s.Topic)
            .OrderByDescending(s => s.CompletedAt)
            .Take(5)
            .ToListAsync();

        var jobMatches = await _context.JobMatches
            .Where(jm => jm.UserId == userId)
            .OrderByDescending(jm => jm.CreatedAt)
            .Take(5)
            .ToListAsync();

        var progressHistory = interviews
            .OrderBy(s => s.CompletedAt)
            .Select(s => new DashboardProgressPointDto
            {
                Label = s.Topic.Name,
                InterviewScore = s.Score,
                Date = s.CompletedAt
            })
            .ToList();

        foreach (var match in jobMatches.OrderBy(jm => jm.CreatedAt))
        {
            progressHistory.Add(new DashboardProgressPointDto
            {
                Label = "Job Match",
                JobMatchAverage = match.MatchPercentage,
                Date = match.CreatedAt
            });
        }

        return progressHistory
            .OrderBy(p => p.Date)
            .ToList();
    }

}
