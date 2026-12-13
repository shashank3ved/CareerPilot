using System.ComponentModel.DataAnnotations;

namespace CareerPilot.API.DTOs.Interviews;

public class SubmitInterviewAnswerRequestDto
{
    [Required]
    public string QuestionId { get; set; } = string.Empty;

    [StringLength(2000,
        ErrorMessage = "Answer cannot exceed 2000 characters.")]
    public string AnswerText { get; set; } = string.Empty;
}