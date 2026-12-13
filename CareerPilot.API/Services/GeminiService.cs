
using System.Net.Http.Headers;
using System.Text;
using System.Text.Json;
using CareerPilot.API.Interfaces;
using CareerPilot.API.Models;
using CareerPilot.API.DTOs.Resumes;

namespace CareerPilot.API.Services;

public class GeminiService : IGeminiService
{
    private readonly HttpClient _httpClient;
    private readonly IConfiguration _configuration;

    private const string Model = "gemini-3.5-flash-lite";

    public GeminiService(
        HttpClient httpClient,
        IConfiguration configuration)
    {
        _httpClient = httpClient;
        _configuration = configuration;
    }

    public async Task<GeminiEvaluationResult> EvaluateAnswerAsync(
        string question,
        string answer)
    {
        var apiKey = _configuration["Gemini:ApiKey"];

        if (string.IsNullOrWhiteSpace(apiKey))
        {
            throw new InvalidOperationException(
                "Gemini API key is not configured.");
        }


        var prompt = $$"""
            Evaluate this interview answer semantically.

            Interview Question:
            {{question}}

            Student Answer:
            {{answer}}

            Evaluate correctness, relevance, clarity and completeness.
            Do not give marks merely for matching keywords.

            Return only valid JSON in this format:
            {
                "score": 0,
                "feedback": "Detailed feedback",
                "strengths": ["Strength 1"],
                "improvementAreas": ["Area 1"],
                "suggestedAnswer": "A better sample answer"
            }

            Rules:
            - Score must be an integer between 0 and 10.
            - Evaluate meaning, not just keywords.
            - Do not reward irrelevant or incorrect information.
            - Keep feedback constructive.
            - Suggested answer should directly address the question.
            """;

        var requestBody = new
        {
            contents = new[]
            {
                new
                {
                    parts = new[]
                    {
                        new { text = prompt }
                    }
                }
            },
            generationConfig = new
            {
                responseMimeType = "application/json",
                temperature = 0.2,
                maxOutputTokens = 1024
            }
        };

        using var request = new HttpRequestMessage(
            HttpMethod.Post,
            $"https://generativelanguage.googleapis.com/v1beta/models/{Model}:generateContent");

        request.Headers.Add("x-goog-api-key", apiKey);

        request.Content = new StringContent(
            JsonSerializer.Serialize(requestBody),
            Encoding.UTF8,
            "application/json");

        using var response = await _httpClient.SendAsync(request);

        if (!response.IsSuccessStatusCode)
        {
            throw new HttpRequestException(
                $"Gemini API request failed with status code {(int)response.StatusCode}.");
        }

        var responseJson = await response.Content.ReadAsStringAsync();

        using var document = JsonDocument.Parse(responseJson);

        var generatedText = document.RootElement
            .GetProperty("candidates")[0]
            .GetProperty("content")
            .GetProperty("parts")[0]
            .GetProperty("text")
            .GetString();

        if (string.IsNullOrWhiteSpace(generatedText))
        {
            throw new InvalidOperationException(
                "Gemini returned an empty evaluation.");
        }

        var result = JsonSerializer.Deserialize<GeminiEvaluationResult>(
            generatedText,
            new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true
            });

        if (result == null || result.Score < 0 || result.Score > 10)
        {
            throw new InvalidOperationException(
                "Gemini returned an invalid evaluation.");
        }

        return result;
    }


    public async Task<ResumeAnalysisResponseDto> AnalyzeResumeAsync(
        string resumeText,
        string targetRole,
        string? jobDescription,
        List<string> detectedSkills)
    {
        var apiKey = _configuration["Gemini:ApiKey"];

        if (string.IsNullOrWhiteSpace(apiKey))
        {
            throw new InvalidOperationException(
                "Gemini API key is not configured.");
        }

        var prompt = $$"""
            Analyze the following student's resume for the target role.

            Target Role:
            {{targetRole}}

            Job Description:
            {{(string.IsNullOrWhiteSpace(jobDescription) ? "Not provided. Use general expectations for this role." : jobDescription)}}

            Resume Text:
            {{resumeText}}

            Skills detected by the existing backend skill detector:
            {{string.Join(", ", detectedSkills)}}

            Return only valid JSON in this format:
            {
                "summary": "Role-specific resume summary",
                "strengths": ["Strength 1"],
                "weaknesses": ["Weakness 1"],
                "detectedSkills": ["Skill 1"],
                "missingSkills": ["Skill 1"],
                "improvementSuggestions": ["Suggestion 1"],
                "score": 82,
                "overallFeedback": "Overall feedback"
            }

            Rules:
            - Analyze only the information supported by the resume.
            - Do not invent projects, qualifications, skills or experience.
            - Use the provided job description when available.
            - If no job description is provided, use typical expectations for the target role.
            - Missing skills means skills not demonstrated in the resume, not proof that the student does not know them.
            - Keep suggestions practical and specific.
            - Keep detectedSkills consistent with the supplied backend-detected skills.
            - Do not generate a numerical score.
            - Return valid JSON only.
            - Generate a resume quality score between 0 and 100.
            - Evaluate resume clarity, structure, relevance, projects,
              achievements and presentation.
            - Do not use job match percentage as resume quality score.
            """;

        var requestBody = new
        {
            contents = new[]
            {
                new
                {
                    parts = new[]
                    {
                        new { text = prompt }
                    }
                }
            },
            generationConfig = new
            {
                responseMimeType = "application/json",
                temperature = 0.2,
                maxOutputTokens = 2048
            }
        };

        using var request = new HttpRequestMessage(
            HttpMethod.Post,
            $"https://generativelanguage.googleapis.com/v1beta/models/{Model}:generateContent");

        request.Headers.Add("x-goog-api-key", apiKey);

        request.Content = new StringContent(
            JsonSerializer.Serialize(requestBody),
            Encoding.UTF8,
            "application/json");

        using var response = await _httpClient.SendAsync(request);

        if (!response.IsSuccessStatusCode)
        {
            throw new HttpRequestException(
                $"Gemini API request failed with status code {(int)response.StatusCode}.");
        }

        var responseJson = await response.Content.ReadAsStringAsync();

        using var document = JsonDocument.Parse(responseJson);

        var generatedText = document.RootElement
            .GetProperty("candidates")[0]
            .GetProperty("content")
            .GetProperty("parts")[0]
            .GetProperty("text")
            .GetString();

        if (string.IsNullOrWhiteSpace(generatedText))
        {
            throw new InvalidOperationException(
                "Gemini returned an empty resume analysis.");
        }

        var result = JsonSerializer.Deserialize<ResumeAnalysisResponseDto>(
            generatedText,
            new JsonSerializerOptions
            {
                PropertyNameCaseInsensitive = true
            });

        if (result == null ||
            string.IsNullOrWhiteSpace(result.Summary) ||
            string.IsNullOrWhiteSpace(result.OverallFeedback) ||
            result.Score == null ||
            result.Score < 0 ||
            result.Score > 100)
        {
            throw new InvalidOperationException(
                "Gemini returned an invalid resume analysis.");
        }

        result.DetectedSkills = detectedSkills;

        return result;
    }

}
