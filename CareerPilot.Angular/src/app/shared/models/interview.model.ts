export type InterviewDifficulty = 'Easy' | 'Medium' | 'Hard';

export interface InterviewTopic {
  id: string;
  name: string;
  description?: string;
  category?: string;
}

export interface InterviewQuestion {
  id: string;
  questionText: string;
  order?: number;
  topic?: string;
  difficulty?: InterviewDifficulty;
  hint?: string;
}

export interface StartInterviewRequest {
  topicId?: string;
  topic: string;
  difficulty: InterviewDifficulty;
}

export interface InterviewSession {
  id: string;
  topic: string;
  difficulty: InterviewDifficulty;
  startedAt?: string;
  status?: 'InProgress' | 'Completed';
  questions: InterviewQuestion[];
}

export interface InterviewAnswer {
  questionId: string;
  answerText: string;
}

export interface InterviewQuestionResult {
  questionId: string;
  questionText: string;
  submittedAnswer?: string;
  score: number;
  maxScore?: number;
  feedback?: string;
  suggestedAnswer?: string;
}

export interface InterviewResult {
  id: string;
  sessionId?: string;
  topic: string;
  difficulty: InterviewDifficulty;
  completedAt: string;
  overallScore: number;
  maxScore?: number;
  overallFeedback: string;
  strengths: string[];
  improvementAreas: string[];
  questionResults: InterviewQuestionResult[];
}

export interface InterviewHistoryItem {
  id: string;
  topic: string;
  difficulty: InterviewDifficulty;
  completedAt: string;
  overallScore: number;
  maxScore?: number;
  status?: string;
}
