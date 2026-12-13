using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using CareerPilot.API.Interfaces;
using CareerPilot.API.DTOs.Skills;

namespace CareerPilot.API.Controllers;

[ApiController]
[Route("api")]
[Authorize]
public class SkillsController : ControllerBase
{
    private readonly IUserSkillService _userSkillService;

    public SkillsController(IUserSkillService userSkillService)
    {
        _userSkillService = userSkillService;
    }

    private int GetUserId()
    {
        return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    }

    // Get all available skills
    [HttpGet("skills")]
    public async Task<IActionResult> GetAllSkills()
    {
        var skills = await _userSkillService.GetAllSkillsAsync();
        return Ok(skills);
    }

    // Get logged-in user's skills
    [HttpGet("profile/skills")]
    public async Task<IActionResult> GetUserSkills()
    {
        var userId = GetUserId();
        var skills = await _userSkillService.GetUserSkillsAsync(userId);

        return Ok(skills);
    }

    // Add a skill
    [HttpPost("profile/skills")]
    public async Task<IActionResult> AddSkill(AddUserSkillRequestDto request)
    {
        var userId = GetUserId();

        var skill = await _userSkillService.AddUserSkillAsync(userId, request);

        return Ok(skill);
    }

    // Update proficiency
    [HttpPut("profile/skills/{id}")]
    public async Task<IActionResult> UpdateSkill(
        int id,
        UpdateUserSkillRequestDto request)
    {
        var userId = GetUserId();

        var skill = await _userSkillService.UpdateUserSkillAsync(
            userId, id, request);

        return Ok(skill);
    }

    // Delete a skill
    [HttpDelete("profile/skills/{id}")]
    public async Task<IActionResult> DeleteSkill(int id)
    {
        var userId = GetUserId();

        await _userSkillService.DeleteUserSkillAsync(userId, id);

        return NoContent();
    }
}