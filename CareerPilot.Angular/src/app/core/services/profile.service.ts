import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { API_ENDPOINTS } from '../config/api.config';
import { StudentProfile, UpdateProfileRequest } from '../../shared/models';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly http = inject(HttpClient);
  private readonly authService = inject(AuthService);

  getProfile(): Observable<StudentProfile> {
    return this.http.get<StudentProfile>(API_ENDPOINTS.profile.base);
  }

  updateProfile(payload: UpdateProfileRequest): Observable<StudentProfile> {
    return this.http.put<StudentProfile>(API_ENDPOINTS.profile.base, payload).pipe(
      tap((updated) => {
        this.authService.updateUserSummary({
          fullName: updated.fullName,
          collegeName: updated.collegeName,
          graduationYear: updated.graduationYear,
        });
      }),
    );
  }
}
