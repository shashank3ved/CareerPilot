namespace CareerPilot.API.DTOs.Interviews;

public class SubmitInterviewAnswerResponseDto
{
    public int Id { get; set; }

    public int QuestionId { get; set; }

    public bool IsSkipped { get; set; }

    public int? Score { get; set; }

    public string? Feedback { get; set; }

    public DateTime SubmittedAt { get; set; }
}