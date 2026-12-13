
using Microsoft.EntityFrameworkCore;
using CareerPilot.API.Data;
using CareerPilot.API.DTOs.Resumes;
using CareerPilot.API.Helpers;
using CareerPilot.API.Interfaces;
using CareerPilot.API.Models;
using System.Text.Json;

namespace CareerPilot.API.Services;

public class ResumeService : IResumeService
{
    private readonly ApplicationDbContext _context;
    private readonly ResumeFileStorage _fileStorage;
    private readonly ResumeTextExtractor _textExtractor;
    private readonly IGeminiService _geminiService;

    public ResumeService(
        ApplicationDbContext context,
        ResumeFileStorage fileStorage,
        ResumeTextExtractor textExtractor,
        IGeminiService geminiService)
    {
        _context = context;
        _fileStorage = fileStorage;
        _textExtractor = textExtractor;
        _geminiService = geminiService;
    }


    public async Task<ResumeResponseDto> UploadResumeAsync(
        int userId,
        IFormFile file)
    {
        var (filePath, _) = await _fileStorage.SaveAsync(file);

        try
        {
            var resume = new Resume
            {
                UserId = userId,
                FileName = Path.GetFileName(file.FileName),
                FilePath = filePath,
                ContentType = file.ContentType,
                FileSize = file.Length,
                UploadedAt = DateTime.UtcNow
            };

            _context.Resumes.Add(resume);
            await _context.SaveChangesAsync();

            return new ResumeResponseDto
            {
                Id = resume.Id,
                FileName = resume.FileName,
                ContentType = resume.ContentType,
                FileSize = resume.FileSize,
                UploadedAt = resume.UploadedAt
            };
        }
        catch
        {
          
            _fileStorage.Delete(filePath);

            throw;
        }
    }

    public async Task<List<ResumeResponseDto>> GetUserResumesAsync(int userId)
    {
        return await _context.Resumes
            .AsNoTracking()
            .Where(r => r.UserId == userId)
            .OrderByDescending(r => r.UploadedAt)
            .Select(r => new ResumeResponseDto
            {
                Id = r.Id,
                FileName = r.FileName,
                ContentType = r.ContentType,
                FileSize = r.FileSize,
                UploadedAt = r.UploadedAt
            })
            .ToListAsync();
    }

    public async Task<ResumeResponseDto?> GetResumeByIdAsync(
        int userId,
        int resumeId)
    {
        return await _context.Resumes
            .AsNoTracking()
            .Where(r => r.Id == resumeId && r.UserId == userId)
            .Select(r => new ResumeResponseDto
            {
                Id = r.Id,
                FileName = r.FileName,
                ContentType = r.ContentType,
                FileSize = r.FileSize,
                UploadedAt = r.UploadedAt
            })
            .FirstOrDefaultAsync();
    }

    public async Task DeleteResumeAsync(int userId, int resumeId)
    {
        var resume = await _context.Resumes
            .FirstOrDefaultAsync(r => r.Id == resumeId && r.UserId == userId);

        if (resume == null)
            throw new KeyNotFoundException("Resume not found.");

        _fileStorage.Delete(resume.FilePath);

        _context.Resumes.Remove(resume);
        await _context.SaveChangesAsync();
    }


    public async Task<ResumeAnalysisResponseDto> AnalyzeResumeAsync(
        int userId,
        int resumeId,
        AnalyzeResumeRequestDto request)
    {
        var resume = await _context.Resumes
            .FirstOrDefaultAsync(r => r.Id == resumeId && r.UserId == userId);

        if (resume == null)
            throw new KeyNotFoundException("Resume not found.");

        var resumeText = await ExtractResumeTextAsync(userId, resumeId);

        var allSkills = await _context.Skills
            .AsNoTracking()
            .ToListAsync();

        var detectedSkills = allSkills
            .Where(s => resumeText.Contains(
                s.Name,
                StringComparison.OrdinalIgnoreCase))
            .Select(s => s.Name)
            .ToList();

        var geminiResult = await _geminiService.AnalyzeResumeAsync(
            resumeText,
            request.TargetRole.Trim(),
            request.JobDescription,
            detectedSkills);

        var analysis = new ResumeAnalysis
        {
            ResumeId = resumeId,
            TargetRole = request.TargetRole.Trim(),
            Summary = geminiResult.Summary,
            Strengths = JsonSerializer.Serialize(geminiResult.Strengths),
            Weaknesses = JsonSerializer.Serialize(geminiResult.Weaknesses),
            DetectedSkills = JsonSerializer.Serialize(detectedSkills),
            MissingSkills = JsonSerializer.Serialize(geminiResult.MissingSkills),
            ImprovementSuggestions = JsonSerializer.Serialize(
                geminiResult.ImprovementSuggestions),
            OverallFeedback = geminiResult.OverallFeedback,
            Score = geminiResult.Score,
            CreatedAt = DateTime.UtcNow
        };

        _context.ResumeAnalyses.Add(analysis);
        await _context.SaveChangesAsync();

        return new ResumeAnalysisResponseDto
        {
            Id = analysis.Id,
            ResumeId = analysis.ResumeId,
            TargetRole = analysis.TargetRole,
            Summary = analysis.Summary,
            Strengths = geminiResult.Strengths,
            Weaknesses = geminiResult.Weaknesses,
            DetectedSkills = detectedSkills,
            MissingSkills = geminiResult.MissingSkills,
            ImprovementSuggestions = geminiResult.ImprovementSuggestions,
            OverallFeedback = analysis.OverallFeedback,
            Score = analysis.Score,
            CreatedAt = analysis.CreatedAt
        };
    }

    public async Task<ResumeAnalysisResponseDto?> GetResumeAnalysisAsync(
        int userId,
        int resumeId)
    {
        var analysis = await _context.ResumeAnalyses
            .AsNoTracking()
            .Where(ra =>
                ra.ResumeId == resumeId &&
                ra.Resume.UserId == userId)
            .OrderByDescending(ra => ra.CreatedAt)
            .FirstOrDefaultAsync();

        if (analysis == null)
            return null;

        return MapAnalysisToDto(analysis);
    }

    public async Task<List<ResumeAnalysisResponseDto>> GetResumeAnalysisHistoryAsync(
        int userId,
        int resumeId)
    {
        var analyses = await _context.ResumeAnalyses
            .AsNoTracking()
            .Where(ra =>
                ra.ResumeId == resumeId &&
                ra.Resume.UserId == userId)
            .OrderByDescending(ra => ra.CreatedAt)
            .ToListAsync();

        return analyses
            .Select(MapAnalysisToDto)
            .ToList();
    }

    private async Task<string> ExtractResumeTextAsync(int userId, int resumeId)
    {
        var resume = await _context.Resumes
            .AsNoTracking()
            .FirstOrDefaultAsync(r => r.Id == resumeId && r.UserId == userId);

        if (resume == null)
            throw new KeyNotFoundException("Resume not found.");

        var fullPath = _fileStorage.GetFullPath(resume.FilePath);

        if (!File.Exists(fullPath))
            throw new FileNotFoundException("Resume file not found.");

        var extractedText = _textExtractor.ExtractText(fullPath);

        if (string.IsNullOrWhiteSpace(extractedText))
            throw new ArgumentException("Could not extract readable text from resume.");

        return extractedText;
    }

    private static ResumeAnalysisResponseDto MapAnalysisToDto(
        ResumeAnalysis analysis)
    {
        return new ResumeAnalysisResponseDto
        {
            Id = analysis.Id,
            ResumeId = analysis.ResumeId,
            TargetRole = analysis.TargetRole,
            Summary = analysis.Summary,
            Strengths = JsonSerializer.Deserialize<List<string>>(
                analysis.Strengths) ?? [],
            Weaknesses = JsonSerializer.Deserialize<List<string>>(
                analysis.Weaknesses) ?? [],
            DetectedSkills = JsonSerializer.Deserialize<List<string>>(
                analysis.DetectedSkills) ?? [],
            MissingSkills = JsonSerializer.Deserialize<List<string>>(
                analysis.MissingSkills) ?? [],
            ImprovementSuggestions = JsonSerializer.Deserialize<List<string>>(
                analysis.ImprovementSuggestions) ?? [],
            OverallFeedback = analysis.OverallFeedback,
            Score = analysis.Score,
            CreatedAt = analysis.CreatedAt
        };
    }
}
