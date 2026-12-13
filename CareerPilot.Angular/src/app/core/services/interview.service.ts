import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_ENDPOINTS } from '../config/api.config';
import {
  InterviewAnswer,
  InterviewDifficulty,
  InterviewHistoryItem,
  InterviewQuestion,
  InterviewResult,
  InterviewSession,
  InterviewTopic,
  StartInterviewRequest,
} from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class InterviewService {
  private readonly http = inject(HttpClient);

  getTopics(): Observable<InterviewTopic[]> {
    return this.http
      .get<(InterviewTopic | string)[] | { items: (InterviewTopic | string)[] }>(
        API_ENDPOINTS.interviews.topics,
      )
      .pipe(
        map((res) => {
          const list = Array.isArray(res) ? res : (res.items ?? []);
          return list.map((item, idx) =>
            typeof item === 'string' ? { id: String(idx + 1), name: item } : item,
          );
        }),
      );
  }

  getQuestions(topic?: string, difficulty?: InterviewDifficulty): Observable<InterviewQuestion[]> {
    let params = new HttpParams();
    if (topic) {
      params = params.set('topic', topic);
    }
    if (difficulty) {
      params = params.set('difficulty', difficulty);
    }

    return this.http
      .get<InterviewQuestion[] | { items: InterviewQuestion[] }>(
        API_ENDPOINTS.interviews.questions,
        { params },
      )
      .pipe(map((res) => (Array.isArray(res) ? res : (res.items ?? []))));
  }

  startInterview(payload: StartInterviewRequest): Observable<InterviewSession> {
    return this.http.post<InterviewSession>(API_ENDPOINTS.interviews.start, payload);
  }

  submitAnswer(interviewId: string, answer: InterviewAnswer): Observable<void> {
    return this.http.post<void>(API_ENDPOINTS.interviews.answers(interviewId), answer);
  }

  completeInterview(interviewId: string): Observable<InterviewResult> {
    return this.http.post<InterviewResult>(API_ENDPOINTS.interviews.complete(interviewId), {});
  }

  getHistory(): Observable<InterviewHistoryItem[]> {
    return this.http
      .get<InterviewHistoryItem[] | { items: InterviewHistoryItem[] }>(
        API_ENDPOINTS.interviews.history,
      )
      .pipe(map((res) => (Array.isArray(res) ? res : (res.items ?? []))));
  }

  getResult(interviewId: string): Observable<InterviewResult> {
    return this.http.get<InterviewResult>(API_ENDPOINTS.interviews.result(interviewId));
  }
}
