namespace CareerPilot.API.DTOs.Interviews;

public class InterviewHistoryItemDto
{
    public string Id { get; set; } = string.Empty;
    public string Topic { get; set; } = string.Empty;
    public string Difficulty { get; set; } = string.Empty;
    public DateTime CompletedAt { get; set; }
    public double OverallScore { get; set; }
    public double MaxScore { get; set; } = 10;
    public string Status { get; set; } = string.Empty;
}