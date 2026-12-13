using System.ComponentModel.DataAnnotations;

namespace CareerPilot.API.DTOs.Interviews;

public class StartInterviewRequestDto
{
    [Required]
    [MaxLength(100)]
    public string Topic { get; set; } = string.Empty;

    public string? TopicId { get; set; }

    [Required]
    [RegularExpression("^(Easy|Medium|Hard)$",
        ErrorMessage = "Difficulty must be Easy, Medium or Hard.")]
    public string Difficulty { get; set; } = "Easy";
}