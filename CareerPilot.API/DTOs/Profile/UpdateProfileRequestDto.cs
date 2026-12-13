
using System.ComponentModel.DataAnnotations;

namespace CareerPilot.API.DTOs.Profile;

public class UpdateProfileRequestDto
{
    [Required]
    [MaxLength(100)]
    public string FullName { get; set; } = string.Empty;

    [MaxLength(150)]
    public string? CollegeName { get; set; }

    [Range(2020, 2040)]
    public int? GraduationYear { get; set; }

    [MaxLength(500)]
    public string? Bio { get; set; }
}
