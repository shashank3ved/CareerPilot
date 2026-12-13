
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using CareerPilot.API.Interfaces;

namespace CareerPilot.API.Controllers;

[ApiController]
[Route("api/dashboard")]
[Authorize]
public class DashboardController : ControllerBase
{
    private readonly IDashboardService _dashboardService;

    public DashboardController(IDashboardService dashboardService)
    {
        _dashboardService = dashboardService;
    }

    private int GetUserId()
    {
        return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    }

    [HttpGet]
    public async Task<IActionResult> GetDashboard()
    {
        var result = await _dashboardService.GetDashboardAsync(GetUserId());
        return Ok(result);
    }

    [HttpGet("activity")]
    public async Task<IActionResult> GetRecentActivity()
    {
        var result = await _dashboardService.GetRecentActivityAsync(GetUserId());
        return Ok(result);
    }

    [HttpGet("progress")]
    public async Task<IActionResult> GetProgressHistory()
    {
        var result = await _dashboardService.GetProgressHistoryAsync(GetUserId());
        return Ok(result);
    }
}
