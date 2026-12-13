namespace CareerPilot.API.DTOs.Jobs;

public class JobMatchResponseDto
{
    public int Id { get; set; }

    public int JobId { get; set; }
    public string JobTitle { get; set; } = string.Empty;
    public string CompanyName { get; set; } = string.Empty;

    public double MatchPercentage { get; set; }

    public List<string> MatchedSkills { get; set; } = [];
    public List<string> MissingSkills { get; set; } = [];

    public List<string> Recommendations { get; set; } = [];

    public DateTime CreatedAt { get; set; }
}