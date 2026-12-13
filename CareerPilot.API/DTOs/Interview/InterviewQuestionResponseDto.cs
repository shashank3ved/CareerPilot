namespace CareerPilot.API.DTOs.Interviews;

public class InterviewQuestionResponseDto
{
    public string Id { get; set; } = string.Empty;
    public string QuestionText { get; set; } = string.Empty;
    public int Order { get; set; }
    public string Topic { get; set; } = string.Empty;
    public string Difficulty { get; set; } = string.Empty;
}