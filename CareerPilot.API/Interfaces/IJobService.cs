
using CareerPilot.API.DTOs.Jobs;
using CareerPilot.API.DTOs.Common;

namespace CareerPilot.API.Interfaces;

public interface IJobService
{
    Task<PaginatedResponseDto<JobResponseDto>> GetAllJobsAsync(
        string? search,
        string? skill,
        string? employmentType,
        string? location,
        int page,
        int pageSize);

    Task<JobResponseDto?> GetJobByIdAsync(int jobId);
}
