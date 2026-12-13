namespace CareerPilot.API.DTOs.Interviews;

public class InterviewResultResponseDto
{
    public string Id { get; set; } = string.Empty;
    public string Topic { get; set; } = string.Empty;
    public string Difficulty { get; set; } = string.Empty;
    public DateTime CompletedAt { get; set; }
    public double OverallScore { get; set; }
    public double MaxScore { get; set; } = 10;
    public string OverallFeedback { get; set; } = string.Empty;
    public List<string> Strengths { get; set; } = new();
    public List<string> ImprovementAreas { get; set; } = new();
    public List<InterviewQuestionResultDto> QuestionResults { get; set; } = new();
}