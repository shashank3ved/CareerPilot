namespace CareerPilot.API.DTOs.Auth;

public class AuthRefreshResultDto
{
    public RefreshResponseDto RefreshResponse { get; set; } = new();
    public string RefreshToken { get; set; } = string.Empty;
}