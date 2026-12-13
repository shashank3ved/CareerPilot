using System.ComponentModel.DataAnnotations;

namespace CareerPilot.API.Models;

public class ResumeAnalysis
{
    public int Id { get; set; }

    public int ResumeId { get; set; }
    public Resume Resume { get; set; } = null!;

    public string Summary { get; set; } = string.Empty;

    [Required]
    [MaxLength(100)]
    public string TargetRole { get; set; } = string.Empty;

    public string Strengths { get; set; } = "[]";

    public string Weaknesses { get; set; } = "[]";

    public string DetectedSkills { get; set; } = "[]";

    public string MissingSkills { get; set; } = "[]";

    public string ImprovementSuggestions { get; set; } = "[]";

    public string OverallFeedback { get; set; } = string.Empty;

    public double? Score { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}