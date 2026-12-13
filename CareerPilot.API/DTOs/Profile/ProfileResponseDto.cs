
namespace CareerPilot.API.DTOs.Profile;

public class ProfileResponseDto
{
    public int Id { get; set; }
    public string FullName { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string? CollegeName { get; set; }
    public int? GraduationYear { get; set; }
    public string? Bio { get; set; }
}
