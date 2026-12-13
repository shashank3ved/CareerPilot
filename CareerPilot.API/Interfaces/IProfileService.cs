
using CareerPilot.API.DTOs.Profile;

namespace CareerPilot.API.Interfaces;

public interface IProfileService
{
    Task<ProfileResponseDto> GetProfileAsync(int userId);

    Task<ProfileResponseDto> UpdateProfileAsync(
        int userId,
        UpdateProfileRequestDto request
    );
}
