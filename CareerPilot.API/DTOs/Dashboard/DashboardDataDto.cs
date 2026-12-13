
namespace CareerPilot.API.DTOs.Dashboard;

public class DashboardDataDto
{
    public string StudentName { get; set; } = string.Empty;
    public int TotalSkills { get; set; }
    public string ResumeAnalysisStatus { get; set; } = "Not Started";
    public string? LatestResumeId { get; set; }
    public double? AverageJobMatchPercentage { get; set; }
    public int CompletedMockInterviews { get; set; }
    public double? AverageInterviewScore { get; set; }
    public double? ReadinessScore { get; set; }
    public List<string> TopMissingSkills { get; set; } = new();
    public List<DashboardActivityDto> RecentActivities { get; set; } = new();
    public List<DashboardRecommendedJobDto> RecommendedJobs { get; set; } = new();
    public List<DashboardProgressPointDto> ProgressHistory { get; set; } = new();
}
