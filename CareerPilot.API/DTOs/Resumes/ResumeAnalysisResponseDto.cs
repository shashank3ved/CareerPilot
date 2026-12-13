namespace CareerPilot.API.DTOs.Resumes;

public class ResumeAnalysisResponseDto
{
    public int Id { get; set; }

    public int ResumeId { get; set; }

    public string TargetRole { get; set; } = string.Empty;

    public string Summary { get; set; } = string.Empty;

    public List<string> Strengths { get; set; } = [];

    public List<string> Weaknesses { get; set; } = [];

    public List<string> DetectedSkills { get; set; } = [];

    public List<string> MissingSkills { get; set; } = [];

    public List<string> ImprovementSuggestions { get; set; } = [];

    public string OverallFeedback { get; set; } = string.Empty;

    public double? Score { get; set; }

    public DateTime CreatedAt { get; set; }
}