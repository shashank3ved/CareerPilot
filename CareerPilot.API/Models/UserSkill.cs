
using System.ComponentModel.DataAnnotations;

namespace CareerPilot.API.Models;

public class UserSkill
{
    public int Id { get; set; }

    public int UserId { get; set; }
    public AppUser User { get; set; } = null!;

    public int SkillId { get; set; }
    public Skill Skill { get; set; } = null!;

    [Required]
    [MaxLength(30)]
    public string ProficiencyLevel { get; set; } = "Beginner";

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
