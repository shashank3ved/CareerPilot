import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpEvent } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_ENDPOINTS } from '../config/api.config';
import { Resume, ResumeAnalysis } from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class ResumeService {
  private readonly http = inject(HttpClient);

  uploadResume(file: File): Observable<HttpEvent<Resume>> {
    const formData = new FormData();
    formData.append('file', file, file.name);

    return this.http.post<Resume>(API_ENDPOINTS.resumes.upload, formData, {
      reportProgress: true,
      observe: 'events',
      withCredentials: true,
    });
  }

  getResumes(): Observable<Resume[]> {
    return this.http
      .get<Resume[] | { items: Resume[] }>(API_ENDPOINTS.resumes.list)
      .pipe(map((res) => (Array.isArray(res) ? res : (res.items ?? []))));
  }

  getResumeById(id: string): Observable<Resume> {
    return this.http.get<Resume>(API_ENDPOINTS.resumes.byId(id));
  }

  analyzeResume(
    id: string,
    targetRole: string,
    jobDescription?: string
  ): Observable<ResumeAnalysis> {
    return this.http.post<ResumeAnalysis>(
      API_ENDPOINTS.resumes.analyze(id),
      {
        targetRole,
        jobDescription: jobDescription || null
      }
    );
  }

  getResumeAnalysis(id: string): Observable<ResumeAnalysis> {
    return this.http.get<ResumeAnalysis>(API_ENDPOINTS.resumes.analysis(id));
  }

  deleteResume(id: string): Observable<void> {
    return this.http.delete<void>(API_ENDPOINTS.resumes.byId(id));
  }
}
