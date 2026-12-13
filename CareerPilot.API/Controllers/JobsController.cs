
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using CareerPilot.API.Interfaces;

namespace CareerPilot.API.Controllers;

[ApiController]
[Route("api/jobs")]
[Authorize]
public class JobsController : ControllerBase
{
    private readonly IJobService _jobService;

    public JobsController(IJobService jobService)
    {
        _jobService = jobService;
    }

    [HttpGet]
    public async Task<IActionResult> GetAllJobs(
        [FromQuery] string? search,
        [FromQuery] string? skill,
        [FromQuery] string? employmentType,
        [FromQuery] string? location,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10)
    {
        var jobs = await _jobService.GetAllJobsAsync(
            search,
            skill,
            employmentType,
            location,
            page,
            pageSize);

        return Ok(jobs);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetJobById(int id)
    {
        var job = await _jobService.GetJobByIdAsync(id);

        if (job == null)
        {
            return NotFound(new { message = "Job not found." });
        }

        return Ok(job);
    }
}
