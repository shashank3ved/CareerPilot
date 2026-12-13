using CareerPilot.API.DTOs.Jobs;

namespace CareerPilot.API.Interfaces;

public interface IJobMatchService
{
    Task<JobMatchResponseDto> MatchJobAsync(int userId, int jobId);

    Task<List<JobMatchResponseDto>> GetMatchHistoryAsync(int userId);

    Task<JobMatchResponseDto?> GetMatchByIdAsync(int userId, int matchId);
}