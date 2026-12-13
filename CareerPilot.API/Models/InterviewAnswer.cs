using System.ComponentModel.DataAnnotations;

namespace CareerPilot.API.Models;

public class InterviewAnswer
{
    public int Id { get; set; }

    public int SessionId { get; set; }

    public InterviewSession Session { get; set; } = null!;

    public int QuestionId { get; set; }

    public InterviewQuestion Question { get; set; } = null!;

    [Required]
    [MaxLength(2000)]
    public string AnswerText { get; set; } = string.Empty;

    public bool IsSkipped { get; set; } = false;

    public DateTime SubmittedAt { get; set; } = DateTime.UtcNow;

    public int? Score { get; set; }

    [MaxLength(1000)]
    public string? Feedback { get; set; }

    [MaxLength(2000)]
    public string? SuggestedAnswer { get; set; }
}