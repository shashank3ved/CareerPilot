
namespace CareerPilot.API.DTOs.Skills;

public class UserSkillResponseDto
{
    public int Id { get; set; }
    public int SkillId { get; set; }
    public string SkillName { get; set; } = string.Empty;
    public string? Category { get; set; }
    public string ProficiencyLevel { get; set; } = string.Empty;
}
