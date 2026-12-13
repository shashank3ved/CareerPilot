import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { API_ENDPOINTS } from '../config/api.config';
import {
  DashboardActivity,
  DashboardData,
  DashboardProgressPoint,
} from '../../shared/models';

@Injectable({ providedIn: 'root' })
export class DashboardService {
  private readonly http = inject(HttpClient);

  getDashboardSummary(): Observable<DashboardData> {
    return this.http.get<DashboardData>(API_ENDPOINTS.dashboard.summary);
  }

  getRecentActivity(): Observable<DashboardActivity[]> {
    return this.http
      .get<DashboardActivity[] | { items: DashboardActivity[] }>(API_ENDPOINTS.dashboard.activity)
      .pipe(map((res) => (Array.isArray(res) ? res : (res.items ?? []))));
  }

  getProgressHistory(): Observable<DashboardProgressPoint[]> {
    return this.http
      .get<DashboardProgressPoint[] | { items: DashboardProgressPoint[] }>(
        API_ENDPOINTS.dashboard.progress,
      )
      .pipe(map((res) => (Array.isArray(res) ? res : (res.items ?? []))));
  }
}
