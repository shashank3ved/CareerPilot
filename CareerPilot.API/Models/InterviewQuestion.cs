using System.ComponentModel.DataAnnotations;

namespace CareerPilot.API.Models;

public class InterviewQuestion
{
    public int Id { get; set; }

    public int TopicId { get; set; }

    public InterviewTopic Topic { get; set; } = null!;

    [Required]
    [MaxLength(1000)]
    public string QuestionText { get; set; } = string.Empty;

    [Required]
    [MaxLength(30)]
    public string Difficulty { get; set; } = "Easy";
}