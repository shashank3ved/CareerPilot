namespace CareerPilot.API.DTOs.Auth;

public class RefreshResponseDto
{
    public string AccessToken { get; set; } = string.Empty;
    public DateTime ExpiresAt { get; set; }
}