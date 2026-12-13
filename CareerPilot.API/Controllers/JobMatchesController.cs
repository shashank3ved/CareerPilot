using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using CareerPilot.API.Interfaces;

namespace CareerPilot.API.Controllers;

[ApiController]
[Route("api/jobs")]
[Authorize]
public class JobMatchesController : ControllerBase
{
    private readonly IJobMatchService _jobMatchService;

    public JobMatchesController(IJobMatchService jobMatchService)
    {
        _jobMatchService = jobMatchService;
    }

    private int GetUserId()
    {
        return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    }

    [HttpPost("{id}/match")]
    public async Task<IActionResult> MatchJob(int id)
    {
        var result = await _jobMatchService.MatchJobAsync(GetUserId(), id);
        return Ok(result);
    }

    [HttpGet("matches")]
    public async Task<IActionResult> GetMatchHistory()
    {
        var result = await _jobMatchService.GetMatchHistoryAsync(GetUserId());
        return Ok(result);
    }

    [HttpGet("matches/{id}")]
    public async Task<IActionResult> GetMatchById(int id)
    {
        var result = await _jobMatchService.GetMatchByIdAsync(GetUserId(), id);

        if (result == null)
            return NotFound(new { message = "Match not found." });

        return Ok(result);
    }
}