
namespace CareerPilot.API.DTOs.Dashboard;

public class DashboardProgressPointDto
{
    public string Label { get; set; } = string.Empty;
    public double? ReadinessScore { get; set; }
    public double? InterviewScore { get; set; }
    public double? JobMatchAverage { get; set; }
    public DateTime? Date { get; set; }
}
