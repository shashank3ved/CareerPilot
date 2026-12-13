namespace CareerPilot.API.DTOs.Interviews;

public class InterviewQuestionResultDto
{
    public string QuestionId { get; set; } = string.Empty;
    public string QuestionText { get; set; } = string.Empty;
    public string? SubmittedAnswer { get; set; }
    public double Score { get; set; }
    public double MaxScore { get; set; } = 10;
    public string? Feedback { get; set; }
    public string? SuggestedAnswer { get; set; }
}