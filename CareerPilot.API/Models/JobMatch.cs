using System.ComponentModel.DataAnnotations;

namespace CareerPilot.API.Models;

public class JobMatch
{
    public int Id { get; set; }

    public int UserId { get; set; }
    public AppUser User { get; set; } = null!;

    public int JobId { get; set; }
    public Job Job { get; set; } = null!;

    public double MatchPercentage { get; set; }

    public string MatchedSkills { get; set; } = "[]";

    public string MissingSkills { get; set; } = "[]";

    public string Recommendations { get; set; } = "[]";

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}