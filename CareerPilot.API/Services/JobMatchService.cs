using System.Text.Json;
using Microsoft.EntityFrameworkCore;
using CareerPilot.API.Data;
using CareerPilot.API.DTOs.Jobs;
using CareerPilot.API.Interfaces;
using CareerPilot.API.Models;

namespace CareerPilot.API.Services;

public class JobMatchService : IJobMatchService
{
    private readonly ApplicationDbContext _context;

    public JobMatchService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<JobMatchResponseDto> MatchJobAsync(int userId, int jobId)
    {
        var job = await _context.Jobs
            .Include(j => j.JobSkills)
                .ThenInclude(js => js.Skill)
            .FirstOrDefaultAsync(j => j.Id == jobId);

        if (job == null)
            throw new KeyNotFoundException("Job not found.");

        var userSkills = await _context.UserSkills
            .Where(us => us.UserId == userId)
            .Include(us => us.Skill)
            .ToListAsync();

        var userSkillIds = userSkills
            .Select(us => us.SkillId)
            .ToHashSet();

        var matchedSkills = job.JobSkills
            .Where(js => userSkillIds.Contains(js.SkillId))
            .Select(js => js.Skill.Name)
            .ToList();

        var missingSkills = job.JobSkills
            .Where(js => !userSkillIds.Contains(js.SkillId))
            .Select(js => js.Skill.Name)
            .ToList();

        var matchPercentage = job.JobSkills.Count == 0
            ? 0
            : Math.Round(
                (double)matchedSkills.Count / job.JobSkills.Count * 100, 2);

        var recommendations = missingSkills
            .Select(skill => $"Learn and practice {skill}.")
            .ToList();

        var match = new JobMatch
        {
            UserId = userId,
            JobId = jobId,
            MatchPercentage = matchPercentage,
            MatchedSkills = JsonSerializer.Serialize(matchedSkills),
            MissingSkills = JsonSerializer.Serialize(missingSkills),
            Recommendations = JsonSerializer.Serialize(recommendations)
        };

        _context.JobMatches.Add(match);
        await _context.SaveChangesAsync();

        return MapToDto(match, job);
    }

    public async Task<List<JobMatchResponseDto>> GetMatchHistoryAsync(int userId)
    {
        var matches = await _context.JobMatches
            .Where(m => m.UserId == userId)
            .Include(m => m.Job)
            .OrderByDescending(m => m.CreatedAt)
            .ToListAsync();

        return matches.Select(m => MapToDto(m, m.Job)).ToList();
    }

    public async Task<JobMatchResponseDto?> GetMatchByIdAsync(int userId, int matchId)
    {
        var match = await _context.JobMatches
            .Include(m => m.Job)
            .FirstOrDefaultAsync(m => m.Id == matchId && m.UserId == userId);

        if (match == null)
            return null;

        return MapToDto(match, match.Job);
    }

    private static JobMatchResponseDto MapToDto(JobMatch match, Job job)
    {
        return new JobMatchResponseDto
        {
            Id = match.Id,
            JobId = job.Id,
            JobTitle = job.Title,
            CompanyName = job.CompanyName,
            MatchPercentage = match.MatchPercentage,
            MatchedSkills = JsonSerializer.Deserialize<List<string>>(match.MatchedSkills) ?? [],
            MissingSkills = JsonSerializer.Deserialize<List<string>>(match.MissingSkills) ?? [],
            Recommendations = JsonSerializer.Deserialize<List<string>>(match.Recommendations) ?? [],
            CreatedAt = match.CreatedAt
        };
    }
}