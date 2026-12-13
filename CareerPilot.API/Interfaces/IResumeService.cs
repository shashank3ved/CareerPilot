
using CareerPilot.API.DTOs.Resumes;

namespace CareerPilot.API.Interfaces;

public interface IResumeService
{
    Task<ResumeResponseDto> UploadResumeAsync(
        int userId,
        IFormFile file
    );

    Task<List<ResumeResponseDto>> GetUserResumesAsync(int userId);

    Task<ResumeResponseDto?> GetResumeByIdAsync(int userId, int resumeId);

    Task DeleteResumeAsync(int userId, int resumeId);

    Task<ResumeAnalysisResponseDto> AnalyzeResumeAsync(
        int userId,
        int resumeId,
        AnalyzeResumeRequestDto request
    );

    Task<ResumeAnalysisResponseDto?> GetResumeAnalysisAsync(
        int userId,
        int resumeId
    );

    Task<List<ResumeAnalysisResponseDto>> GetResumeAnalysisHistoryAsync(
        int userId,
        int resumeId
    );
}
