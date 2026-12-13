
namespace CareerPilot.API.Interfaces;
using CareerPilot.API.Models;
using CareerPilot.API.DTOs.Resumes;

public interface IGeminiService
{
    Task<GeminiEvaluationResult> EvaluateAnswerAsync(
        string question,
        string answer);

    Task<ResumeAnalysisResponseDto> AnalyzeResumeAsync(
        string resumeText,
        string targetRole,
        string? jobDescription,
        List<string> detectedSkills);
}
