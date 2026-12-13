import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_ENDPOINTS } from '../config/api.config';
import { Job, JobFilterParams, JobMatch, PaginatedResponse, Skill } from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class JobsService {
  private readonly http = inject(HttpClient);

  getJobs(filters?: JobFilterParams): Observable<PaginatedResponse<Job>> {
    let params = new HttpParams();
    if (filters?.search?.trim()) {
      params = params.set('search', filters.search.trim());
    }
    if (filters?.company?.trim()) {
      params = params.set('company', filters.company.trim());
    }
    if (filters?.skill?.trim()) {
      params = params.set('skill', filters.skill.trim());
    }
    if (filters?.employmentType?.trim()) {
      params = params.set('employmentType', filters.employmentType.trim());
    }
    if (filters?.location?.trim()) {
      params = params.set('location', filters.location.trim());
    }
    if (filters?.page) {
      params = params.set('page', String(filters.page));
    }
    if (filters?.pageSize) {
      params = params.set('pageSize', String(filters.pageSize));
    }

    return this.http.get<Job[] | PaginatedResponse<Job>>(API_ENDPOINTS.jobs.list, { params }).pipe(
      map((res) => {
        if (Array.isArray(res)) {
          return {
            items: res,
            totalCount: res.length,
            page: filters?.page ?? 1,
            pageSize: filters?.pageSize ?? (res.length || 10),
          };
        }
        return {
          items: res.items ?? [],
          totalCount: res.totalCount ?? (res.items?.length ?? 0),
          page: res.page ?? filters?.page ?? 1,
          pageSize: res.pageSize ?? filters?.pageSize ?? 10,
        };
      }),
    );
  }

  getJobById(id: string): Observable<Job> {
    return this.http.get<Job>(API_ENDPOINTS.jobs.byId(id));
  }

  getJobSkills(id: string): Observable<(string | Skill)[]> {
    return this.http
      .get<(string | Skill)[] | { items: (string | Skill)[] }>(API_ENDPOINTS.jobs.skills(id))
      .pipe(map((res) => (Array.isArray(res) ? res : (res.items ?? []))));
  }

  matchJob(id: string): Observable<JobMatch> {
    return this.http.post<JobMatch>(API_ENDPOINTS.jobs.match(id), {});
  }

  getJobMatches(): Observable<JobMatch[]> {
    return this.http
      .get<JobMatch[] | { items: JobMatch[] }>(API_ENDPOINTS.jobs.matches)
      .pipe(map((res) => (Array.isArray(res) ? res : (res.items ?? []))));
  }

  getJobMatchById(id: string): Observable<JobMatch> {
    return this.http.get<JobMatch>(API_ENDPOINTS.jobs.matchById(id));
  }
}
