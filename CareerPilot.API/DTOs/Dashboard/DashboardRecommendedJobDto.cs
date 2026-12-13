
namespace CareerPilot.API.DTOs.Dashboard;

public class DashboardRecommendedJobDto
{
    public string Id { get; set; } = string.Empty;
    public string Title { get; set; } = string.Empty;
    public string CompanyName { get; set; } = string.Empty;
    public string? Location { get; set; }
    public double? MatchPercentage { get; set; }
    public int MatchedSkillsCount { get; set; }
    public int RequiredSkillsCount { get; set; }
}
