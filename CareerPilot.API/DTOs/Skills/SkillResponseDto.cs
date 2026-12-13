
namespace CareerPilot.API.DTOs.Skills;

public class SkillResponseDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Category { get; set; }
}
