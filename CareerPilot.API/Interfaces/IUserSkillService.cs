
using CareerPilot.API.DTOs.Skills;

namespace CareerPilot.API.Interfaces;

public interface IUserSkillService
{
    Task<List<SkillResponseDto>> GetAllSkillsAsync();

    Task<List<UserSkillResponseDto>> GetUserSkillsAsync(int userId);

    Task<UserSkillResponseDto> AddUserSkillAsync(
        int userId,
        AddUserSkillRequestDto request
    );

    Task<UserSkillResponseDto> UpdateUserSkillAsync(
        int userId,
        int userSkillId,
        UpdateUserSkillRequestDto request
    );

    Task DeleteUserSkillAsync(int userId, int userSkillId);
}
