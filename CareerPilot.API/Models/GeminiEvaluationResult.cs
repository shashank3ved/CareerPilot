
namespace CareerPilot.API.Models;

public class GeminiEvaluationResult
{
    public int Score { get; set; }

    public string Feedback { get; set; } = string.Empty;

    public List<string> Strengths { get; set; } = new();

    public List<string> ImprovementAreas { get; set; } = new();

    public string SuggestedAnswer { get; set; } = string.Empty;
}
