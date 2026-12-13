
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using CareerPilot.API.Interfaces;
using CareerPilot.API.DTOs.Interviews;

namespace CareerPilot.API.Controllers;

[ApiController]
[Route("api/interviews")]
[Authorize]
public class InterviewsController : ControllerBase
{
    private readonly IInterviewService _interviewService;

    public InterviewsController(IInterviewService interviewService)
    {
        _interviewService = interviewService;
    }

    private int GetUserId()
    {
        return int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
    }

    [HttpGet("topics")]
    public async Task<IActionResult> GetTopics()
    {
        var topics = await _interviewService.GetTopicsAsync();
        return Ok(topics);
    }

    [HttpGet("questions")]
    public async Task<IActionResult> GetQuestions(
        [FromQuery] string? topic,
        [FromQuery] string? difficulty)
    {
        var questions = await _interviewService.GetQuestionsAsync(topic, difficulty);
        return Ok(questions);
    }

    [HttpPost("start")]
    public async Task<IActionResult> StartInterview(
        [FromBody] StartInterviewRequestDto request)
    {
        var session = await _interviewService.StartInterviewAsync(GetUserId(), request);
        return Ok(session);
    }

    [HttpPost("{id:int}/answers")]
    public async Task<IActionResult> SubmitAnswer(
        int id,
        [FromBody] SubmitInterviewAnswerRequestDto request)
    {
        await _interviewService.SubmitAnswerAsync(GetUserId(), id, request);
        return NoContent();
    }

    [HttpPost("{id:int}/complete")]
    public async Task<IActionResult> CompleteInterview(int id)
    {
        var result = await _interviewService.CompleteInterviewAsync(GetUserId(), id);
        return Ok(result);
    }

    [HttpGet("history")]
    public async Task<IActionResult> GetHistory()
    {
        var history = await _interviewService.GetHistoryAsync(GetUserId());
        return Ok(history);
    }

    [HttpGet("{id:int}/result")]
    public async Task<IActionResult> GetResult(int id)
    {
        var result = await _interviewService.GetResultAsync(GetUserId(), id);
        return Ok(result);
    }
}
