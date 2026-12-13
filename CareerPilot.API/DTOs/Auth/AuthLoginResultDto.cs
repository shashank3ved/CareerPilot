namespace CareerPilot.API.DTOs.Auth;

public class AuthLoginResultDto
{
    public LoginResponseDto LoginResponse { get; set; } = new();

    public string RefreshToken { get; set; } = string.Empty;
}