using System.ComponentModel.DataAnnotations;

namespace CareerPilot.API.Models;

public class InterviewSession
{
    public int Id { get; set; }

    public int UserId { get; set; }

    public AppUser User { get; set; } = null!;

    public int TopicId { get; set; }

    public InterviewTopic Topic { get; set; } = null!;

    [Required]
    [MaxLength(30)]
    public string Difficulty { get; set; } = "Easy";

    [Required]
    public string SelectedQuestionIds { get; set; } = "[]";

    public DateTime StartedAt { get; set; } = DateTime.UtcNow;

    public DateTime? CompletedAt { get; set; }

    public double? Score { get; set; }

    [MaxLength(2000)]
    public string? Feedback { get; set; }

    public string Strengths { get; set; } = "[]";

    public string ImprovementAreas { get; set; } = "[]";

    public ICollection<InterviewAnswer> Answers { get; set; }
        = new List<InterviewAnswer>();
}