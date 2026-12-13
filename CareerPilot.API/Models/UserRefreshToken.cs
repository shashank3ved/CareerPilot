using System.ComponentModel.DataAnnotations;

namespace CareerPilot.API.Models;

public class UserRefreshToken
{
    public int Id { get; set; }

    public int UserId { get; set; }

    [Required]
    public string TokenHash { get; set; } = string.Empty;

    public Guid FamilyId { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;

    public DateTime ExpiresAt { get; set; }

    public DateTime? RevokedAt { get; set; }

    public AppUser User { get; set; } = null!;
}