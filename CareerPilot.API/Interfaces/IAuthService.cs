using CareerPilot.API.DTOs.Auth;

namespace CareerPilot.API.Interfaces
{
    public interface IAuthService
    {
        Task<RegisterResponseDto> RegisterAsync(RegisterRequestDto request);

        Task<AuthLoginResultDto> LoginAsync(LoginRequestDto request);
        Task<AuthRefreshResultDto> RefreshTokenAsync(string refreshToken);
        Task LogoutAsync(string? refreshToken);
    }
}