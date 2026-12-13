
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using CareerPilot.API.Interfaces;
using CareerPilot.API.DTOs.Resumes;

namespace CareerPilot.API.Controllers;

[ApiController]
[Route("api/resumes")]
[Authorize]
public class ResumesController : ControllerBase
{
    private readonly IResumeService _resumeService;

    public ResumesController(IResumeService resumeService)
    {
        _resumeService = resumeService;
    }

    private int GetUserId()
    {
        return int.Parse(
            User.FindFirstValue(ClaimTypes.NameIdentifier)!
        );
    }

    [HttpPost("upload")]
    [Consumes("multipart/form-data")]
    public async Task<IActionResult> UploadResume(IFormFile file)
    {
        var userId = GetUserId();

        var result = await _resumeService.UploadResumeAsync(userId, file);

        return CreatedAtAction(
            nameof(GetResumeById),
            new { id = result.Id },
            result
        );
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetResumeById(int id)
    {
        var userId = GetUserId();

        var result = await _resumeService.GetResumeByIdAsync(userId, id);

        if (result == null)
            return NotFound(new { message = "Resume not found." });

        return Ok(result);
    }

    [HttpGet]
    public async Task<IActionResult> GetMyResumes()
    {
        var userId = GetUserId();

        var result = await _resumeService.GetUserResumesAsync(userId);

        return Ok(result);
    }

    [HttpPost("{id:int}/analyze")]
    public async Task<IActionResult> AnalyzeResume(
        int id,
        AnalyzeResumeRequestDto request)
    {
        var userId = GetUserId();

        var result = await _resumeService.AnalyzeResumeAsync(
            userId,
            id,
            request
        );

        return Ok(result);
    }

    [HttpGet("{id:int}/analysis")]
    public async Task<IActionResult> GetResumeAnalysis(int id)
    {
        var userId = GetUserId();

        var resume = await _resumeService.GetResumeByIdAsync(userId, id);

        if (resume == null)
            return NotFound(new { message = "Resume not found." });

        var result = await _resumeService.GetResumeAnalysisAsync(userId, id);

        if (result == null)
            return NotFound(new { message = "Analysis not found." });

        return Ok(result);
    }

    [HttpGet("{id:int}/analysis/history")]
    public async Task<IActionResult> GetResumeAnalysisHistory(int id)
    {
        var userId = GetUserId();

        var resume = await _resumeService.GetResumeByIdAsync(userId, id);

        if (resume == null)
            return NotFound(new { message = "Resume not found." });

        var result = await _resumeService.GetResumeAnalysisHistoryAsync(
            userId,
            id
        );

        return Ok(result);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteResume(int id)
    {
        var userId = GetUserId();

        await _resumeService.DeleteResumeAsync(userId, id);

        return NoContent();
    }
}
