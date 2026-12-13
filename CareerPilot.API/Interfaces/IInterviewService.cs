
using CareerPilot.API.DTOs.Interviews;

namespace CareerPilot.API.Interfaces;

public interface IInterviewService
{
    Task<List<InterviewTopicResponseDto>> GetTopicsAsync();

    Task<List<InterviewQuestionResponseDto>> GetQuestionsAsync(
        string? topic,
        string? difficulty);

    Task<InterviewSessionResponseDto> StartInterviewAsync(
        int userId,
        StartInterviewRequestDto request);

    Task SubmitAnswerAsync(
        int userId,
        int sessionId,
        SubmitInterviewAnswerRequestDto request);

    Task<InterviewResultResponseDto> CompleteInterviewAsync(
        int userId,
        int sessionId);

    Task<List<InterviewHistoryItemDto>> GetHistoryAsync(int userId);

    Task<InterviewResultResponseDto> GetResultAsync(
        int userId,
        int sessionId);
}
