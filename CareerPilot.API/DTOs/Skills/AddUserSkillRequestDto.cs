
using System.ComponentModel.DataAnnotations;

namespace CareerPilot.API.DTOs.Skills;

public class AddUserSkillRequestDto
{
    [Required]
    public int SkillId { get; set; }

    [Required]
    [RegularExpression("^(Beginner|Intermediate|Advanced)$")]
    public string ProficiencyLevel { get; set; } = "Beginner";
}
