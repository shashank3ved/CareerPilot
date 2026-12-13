
using System.ComponentModel.DataAnnotations;

namespace CareerPilot.API.DTOs.Skills;

public class UpdateUserSkillRequestDto
{
    [Required]
    [RegularExpression("^(Beginner|Intermediate|Advanced)$")]
    public string ProficiencyLevel { get; set; } = "Beginner";
}
