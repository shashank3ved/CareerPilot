namespace CareerPilot.API.DTOs.Interviews;

public class InterviewSessionResponseDto
{
    public string Id { get; set; } = string.Empty;
    public string Topic { get; set; } = string.Empty;
    public string Difficulty { get; set; } = string.Empty;
    public DateTime StartedAt { get; set; }
    public string Status { get; set; } = "InProgress";
    public List<InterviewQuestionResponseDto> Questions { get; set; } = new();
}