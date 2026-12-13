
using Microsoft.EntityFrameworkCore;
using CareerPilot.API.Data;
using CareerPilot.API.DTOs.Interviews;
using CareerPilot.API.Models;
using System.Text.Json;
using CareerPilot.API.Interfaces;

namespace CareerPilot.API.Services;

public class InterviewService : IInterviewService
{
    private readonly ApplicationDbContext _context;
    private readonly IGeminiService _geminiService;

    public InterviewService(ApplicationDbContext context, IGeminiService geminiService)
    {
        _context = context;
        _geminiService = geminiService;
    }

    public async Task<List<InterviewTopicResponseDto>> GetTopicsAsync()
    {
        return await _context.InterviewTopics
            .OrderBy(t => t.Id)
            .Select(t => new InterviewTopicResponseDto
            {
                Id = t.Id.ToString(),
                Name = t.Name,
                Description = t.Description
            })
            .ToListAsync();
    }

    public async Task<List<InterviewQuestionResponseDto>> GetQuestionsAsync(
        string? topic,
        string? difficulty)
    {
        var query = _context.InterviewQuestions
            .Include(q => q.Topic)
            .AsQueryable();

        if (!string.IsNullOrWhiteSpace(topic))
        {
            query = query.Where(q => q.Topic.Name == topic);
        }

        if (!string.IsNullOrWhiteSpace(difficulty))
        {
            query = query.Where(q => q.Difficulty == difficulty);
        }

        return await query
            .OrderBy(q => q.Id)
            .Select(q => new InterviewQuestionResponseDto
            {
                Id = q.Id.ToString(),
                QuestionText = q.QuestionText,
                Order = q.Id,
                Topic = q.Topic.Name,
                Difficulty = q.Difficulty
            })
            .ToListAsync();
    }



    public async Task<InterviewSessionResponseDto> StartInterviewAsync(
        int userId,
        StartInterviewRequestDto request)
    {
        InterviewTopic? topic;

        if (!string.IsNullOrWhiteSpace(request.TopicId))
        {
            if (!int.TryParse(request.TopicId, out int topicId))
            {
                throw new ArgumentException("Invalid topic ID.");
            }

            topic = await _context.InterviewTopics
                .FirstOrDefaultAsync(t => t.Id == topicId);
        }
        else
        {
            topic = await _context.InterviewTopics
                .FirstOrDefaultAsync(t => t.Name == request.Topic);
        }

        if (topic == null)
        {
            throw new KeyNotFoundException("Interview topic not found.");
        }

        const int questionLimit = 5;

        var availableQuestions = await _context.InterviewQuestions
            .Where(q =>
                q.TopicId == topic.Id &&
                q.Difficulty == request.Difficulty)
            .ToListAsync();

        var questions = availableQuestions
            .OrderBy(q => Random.Shared.Next())
            .Take(questionLimit)
            .ToList();

        if (questions.Count < questionLimit)
        {
            throw new ArgumentException(
                $"At least {questionLimit} questions are required for this topic and difficulty.");
        }

        var selectedQuestionIds = questions
            .Select(q => q.Id)
            .ToList();

        var session = new InterviewSession
        {
            UserId = userId,
            TopicId = topic.Id,
            Difficulty = request.Difficulty,
            SelectedQuestionIds = JsonSerializer.Serialize(selectedQuestionIds),
            StartedAt = DateTime.UtcNow
        };

        _context.InterviewSessions.Add(session);

        await _context.SaveChangesAsync();

        return new InterviewSessionResponseDto
        {
            Id = session.Id.ToString(),
            Topic = topic.Name,
            Difficulty = session.Difficulty,
            StartedAt = session.StartedAt,
            Status = "InProgress",
            Questions = questions.Select((q, index) =>
                new InterviewQuestionResponseDto
                {
                    Id = q.Id.ToString(),
                    QuestionText = q.QuestionText,
                    Order = index + 1,
                    Topic = topic.Name,
                    Difficulty = q.Difficulty
                }).ToList()
        };
    }


    public async Task SubmitAnswerAsync(
        int userId,
        int sessionId,
        SubmitInterviewAnswerRequestDto request)
    {
        if (!int.TryParse(request.QuestionId, out int questionId))
        {
            throw new ArgumentException("Invalid question ID.");
        }

        var session = await _context.InterviewSessions
            .FirstOrDefaultAsync(s =>
                s.Id == sessionId &&
                s.UserId == userId);

        if (session == null)
        {
            throw new KeyNotFoundException("Interview session not found.");
        }

        if (session.CompletedAt != null)
        {
            throw new ArgumentException("Interview is already completed.");
        }

        var selectedQuestionIds =
            JsonSerializer.Deserialize<List<int>>(session.SelectedQuestionIds)
            ?? new List<int>();

        if (!selectedQuestionIds.Contains(questionId))
        {
            throw new KeyNotFoundException(
                "Question not found in this interview.");
        }

        var question = await _context.InterviewQuestions
            .FirstOrDefaultAsync(q =>
                q.Id == questionId &&
                q.TopicId == session.TopicId &&
                q.Difficulty == session.Difficulty);

        if (question == null)
        {
            throw new KeyNotFoundException("Question not found in this interview.");
        }

        var existingAnswer = await _context.InterviewAnswers
            .FirstOrDefaultAsync(a =>
                a.SessionId == sessionId &&
                a.QuestionId == questionId);

        if (existingAnswer != null)
        {
            throw new ArgumentException("Answer for this question is already submitted.");
        }

        var answerText = request.AnswerText.Trim();

        var answer = new InterviewAnswer
        {
            SessionId = sessionId,
            QuestionId = questionId,
            AnswerText = answerText,
            IsSkipped = string.IsNullOrWhiteSpace(answerText),
            SubmittedAt = DateTime.UtcNow
        };

        _context.InterviewAnswers.Add(answer);

        await _context.SaveChangesAsync();
    }


    public async Task<List<InterviewHistoryItemDto>> GetHistoryAsync(int userId)
    {
        return await _context.InterviewSessions
            .Include(s => s.Topic)
            .Where(s =>
                s.UserId == userId &&
                s.CompletedAt != null)
            .OrderByDescending(s => s.CompletedAt)
            .Select(s => new InterviewHistoryItemDto
            {
                Id = s.Id.ToString(),
                Topic = s.Topic.Name,
                Difficulty = s.Difficulty,
                CompletedAt = s.CompletedAt!.Value,
                OverallScore = s.Score ?? 0,
                MaxScore = 10,
                Status = "Completed"
            })
            .ToListAsync();
    }


    public async Task<InterviewResultResponseDto> GetResultAsync(
        int userId,
        int sessionId)
    {
        var session = await _context.InterviewSessions
            .Include(s => s.Topic)
            .Include(s => s.Answers)
                .ThenInclude(a => a.Question)
            .FirstOrDefaultAsync(s =>
                s.Id == sessionId &&
                s.UserId == userId);

        if (session == null)
        {
            throw new KeyNotFoundException("Interview session not found.");
        }

        if (session.CompletedAt == null)
        {
            throw new ArgumentException("Interview is not completed yet.");
        }

        var selectedQuestionIds =
            JsonSerializer.Deserialize<List<int>>(session.SelectedQuestionIds)
            ?? new List<int>();

        var questionResults = session.Answers
            .OrderBy(a => selectedQuestionIds.IndexOf(a.QuestionId))
            .Select(a => new InterviewQuestionResultDto
            {
                QuestionId = a.QuestionId.ToString(),
                QuestionText = a.Question.QuestionText,
                SubmittedAnswer = a.IsSkipped ? null : a.AnswerText,
                Score = a.Score ?? 0,
                MaxScore = 10,
                Feedback = a.Feedback,
                SuggestedAnswer = a.SuggestedAnswer
            })
            .ToList();

        var strengths = JsonSerializer.Deserialize<List<string>>(session.Strengths)
                        ?? new List<string>();

        var improvementAreas = JsonSerializer.Deserialize<List<string>>(session.ImprovementAreas)
                                ?? new List<string>();            

        return new InterviewResultResponseDto
        {
            Id = session.Id.ToString(),
            Topic = session.Topic.Name,
            Difficulty = session.Difficulty,
            CompletedAt = session.CompletedAt.Value,
            OverallScore = session.Score ?? 0,
            MaxScore = 10,
            OverallFeedback = session.Feedback ?? string.Empty,
            Strengths = strengths,
            ImprovementAreas = improvementAreas,
            QuestionResults = questionResults
            
        };
    }


    public async Task<InterviewResultResponseDto> CompleteInterviewAsync(
        int userId,
        int sessionId)
    {
        var session = await _context.InterviewSessions
            .Include(s => s.Topic)
            .Include(s => s.Answers)
                .ThenInclude(a => a.Question)
            .FirstOrDefaultAsync(s =>
                s.Id == sessionId &&
                s.UserId == userId);

        if (session == null)
        {
            throw new KeyNotFoundException("Interview session not found.");
        }

        if (session.CompletedAt != null)
        {
            throw new ArgumentException("Interview is already completed.");
        }

        var selectedQuestionIds =
            JsonSerializer.Deserialize<List<int>>(session.SelectedQuestionIds)
            ?? new List<int>();

        var totalQuestions = selectedQuestionIds.Count;

        if (session.Answers.Count != totalQuestions)
        {
            throw new ArgumentException(
                "Please submit an answer or skip every question before completing the interview.");
        }

        var evaluations = new Dictionary<int, GeminiEvaluationResult>();

        // Evaluate all non-skipped answers first.
        // Database will be updated only after every evaluation succeeds.
        foreach (var answer in session.Answers)
        {
            if (answer.IsSkipped)
            {
                continue;
            }

            var evaluation = await _geminiService.EvaluateAnswerAsync(
                answer.Question.QuestionText,
                answer.AnswerText);

            if (evaluation.Score < 0 || evaluation.Score > 10)
            {
                throw new InvalidOperationException(
                    "Gemini returned an invalid score.");
            }

            evaluations.Add(answer.Id, evaluation);
        }

        var strengths = new List<string>();
        var improvementAreas = new List<string>();

        foreach (var answer in session.Answers)
        {
            if (answer.IsSkipped)
            {
                answer.Score = null;
                answer.Feedback = null;
                answer.SuggestedAnswer = null;
                continue;
            }

            var evaluation = evaluations[answer.Id];

            answer.Score = evaluation.Score;
            answer.Feedback = evaluation.Feedback?.Length > 1000 ? evaluation.Feedback[..1000] : evaluation.Feedback;
            answer.SuggestedAnswer = evaluation.SuggestedAnswer?.Length > 2000 ? evaluation.SuggestedAnswer[..2000] : evaluation.SuggestedAnswer;

            strengths.AddRange(evaluation.Strengths ?? new List<string>());
            improvementAreas.AddRange(
                evaluation.ImprovementAreas ?? new List<string>());
        }

        strengths = strengths
            .Where(s => !string.IsNullOrWhiteSpace(s))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();

        improvementAreas = improvementAreas
            .Where(s => !string.IsNullOrWhiteSpace(s))
            .Distinct(StringComparer.OrdinalIgnoreCase)
            .ToList();

        var totalScore = session.Answers.Sum(a => a.Score ?? 0);

        session.Score = Math.Round(
            (double)totalScore / totalQuestions, 2);

        session.Feedback = string.Join(
            " ",
            session.Answers
                .Where(a => !string.IsNullOrWhiteSpace(a.Feedback))
                .Select(a => a.Feedback));

        if (session.Feedback.Length > 2000)
        {
            session.Feedback = session.Feedback[..2000];
        }

        session.Strengths = JsonSerializer.Serialize(strengths);
        session.ImprovementAreas = JsonSerializer.Serialize(improvementAreas);
        session.CompletedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();

        var questionResults = session.Answers
            .OrderBy(a => selectedQuestionIds.IndexOf(a.QuestionId))
            .Select(a => new InterviewQuestionResultDto
            {
                QuestionId = a.QuestionId.ToString(),
                QuestionText = a.Question.QuestionText,
                SubmittedAnswer = a.IsSkipped ? null : a.AnswerText,
                Score = a.Score ?? 0,
                MaxScore = 10,
                Feedback = a.Feedback,
                SuggestedAnswer = a.SuggestedAnswer
            })
            .ToList();

        return new InterviewResultResponseDto
        {
            Id = session.Id.ToString(),
            Topic = session.Topic.Name,
            Difficulty = session.Difficulty,
            CompletedAt = session.CompletedAt.Value,
            OverallScore = session.Score.Value,
            MaxScore = 10,
            OverallFeedback = session.Feedback,
            Strengths = strengths,
            ImprovementAreas = improvementAreas,
            QuestionResults = questionResults
        };
    }

}
