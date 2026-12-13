namespace CareerPilot.API.DTOs.Resumes;
using System.ComponentModel.DataAnnotations;

public class AnalyzeResumeRequestDto
{
    [Required]
    [StringLength(100, MinimumLength = 2)]
    public string TargetRole { get; set; } = string.Empty;

    [StringLength(5000)]
    public string? JobDescription { get; set; }
}