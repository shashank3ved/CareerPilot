import { Injectable, PLATFORM_ID, computed, inject, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import {
  Observable,
  catchError,
  finalize,
  firstValueFrom,
  map,
  of,
  shareReplay,
  switchMap,
  tap,
  throwError,
} from 'rxjs';
import { API_ENDPOINTS } from '../config/api.config';
import { AuthResponse, LoginRequest, RegisterRequest, User } from '../../shared/models';

/**
 * Manages hybrid JWT authentication:
 * - Short-lived access token is stored strictly in memory (never localStorage/sessionStorage).
 * - Refresh token is stored exclusively as an HttpOnly cookie managed by the ASP.NET Core backend.
 * - Simultaneous 401 refresh calls are coalesced into a single in-flight POST /auth/refresh request.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  // Kept strictly in JS memory only.
  private accessToken: string | null = null;
  private refreshInFlight$: Observable<string> | null = null;
  private initPromise: Promise<void> | null = null;
  private csrfToken: string | null = null;

  private readonly _currentUser = signal<User | null>(null);
  private readonly _sessionInitialized = signal<boolean>(false);

  readonly currentUser = this._currentUser.asReadonly();
  readonly sessionInitialized = this._sessionInitialized.asReadonly();
  readonly isAuthenticated = computed(() => this._currentUser() !== null && this.accessToken !== null);

  getAccessToken(): string | null {
    return this.accessToken;
  }

  private fetchCsrfToken(): Observable<string> {
    return this.http
      .get<{ token: string }>(API_ENDPOINTS.auth.csrfToken, {
        withCredentials: true,
      })
      .pipe(
        map((response) => {
          if (!response?.token) {
            throw new Error('CSRF token was not received.');
          }

          return response.token;
        }),
        tap((token) => {
          this.csrfToken = token;
        }),
      );
  }

  /**
   * Attempts once on browser startup to restore an existing session via HttpOnly refresh cookie.
   */
  initializeSession(): Promise<void> {
    if (!isPlatformBrowser(this.platformId)) {
      this._sessionInitialized.set(true);
      return Promise.resolve();
    }

    if (this._sessionInitialized()) {
      return Promise.resolve();
    }

    if (this.initPromise) {
      return this.initPromise;
    }

    this.initPromise = firstValueFrom(
      this.refreshAccessToken().pipe(
        switchMap(() => (this._currentUser() ? of(this._currentUser()) : this.fetchCurrentUser())),
        catchError(() => {
          this.clearAuthState();
          return of(null);
        }),
        finalize(() => {
          this._sessionInitialized.set(true);
          this.initPromise = null;
        }),
      ),
    ).then(() => undefined);

    return this.initPromise;
  }

  login(payload: LoginRequest): Observable<User> {
    return this.fetchCsrfToken().pipe(
      switchMap((token) =>
        this.http.post<AuthResponse>(
          API_ENDPOINTS.auth.login,
          payload,
          {
            withCredentials: true,
            headers: {
              'X-CSRF-TOKEN': token,
            },
          },
        ),
      ),
      switchMap((response) => {
        this.accessToken = response.accessToken;

        if (response.user) {
          this._currentUser.set(response.user);
          return of(response.user);
        }

        return this.fetchCurrentUser();
      }),
    );
  }

  register(payload: RegisterRequest): Observable<AuthResponse | User | void> {
    return this.http.post<AuthResponse | User | void>(API_ENDPOINTS.auth.register, payload, {
      withCredentials: true,
    });
  }

  fetchCurrentUser(): Observable<User> {
    return this.http.get<User>(API_ENDPOINTS.auth.me).pipe(
      tap((user) => this._currentUser.set(user)),
    );
  }

  /**
   * Refreshes the access token using the HttpOnly refresh cookie.
   * Coordinates concurrent calls so only one POST /auth/refresh executes at a time.
   */
  refreshAccessToken(): Observable<string> {
    if (this.refreshInFlight$) {
      return this.refreshInFlight$;
    }

    this.refreshInFlight$ = this.fetchCsrfToken().pipe(
      switchMap((token) =>
        this.http.post<AuthResponse>(
          API_ENDPOINTS.auth.refresh,
          {},
          {
            withCredentials: true,
            headers: {
              'X-CSRF-TOKEN': token,
            },
          },
        ),
      ),
      map((response) => {
        if (!response?.accessToken) {
          throw new Error('Refresh response did not contain an access token.');
        }

        this.accessToken = response.accessToken;

        if (response.user) {
          this._currentUser.set(response.user);
        }

        return response.accessToken;
      }),
      catchError((err) => {
        this.clearAuthState();
        return throwError(() => err);
      }),
      finalize(() => {
        this.refreshInFlight$ = null;
      }),
      shareReplay(1),
    );

    return this.refreshInFlight$;
  }

  logout(redirectToLogin = true): Observable<void> {
    return this.fetchCsrfToken().pipe(
      switchMap((token) =>
        this.http.post<void>(
          API_ENDPOINTS.auth.logout,
          {},
          {
            withCredentials: true,
            headers: {
              'X-CSRF-TOKEN': token,
            },
          },
        ),
      ),
      catchError(() => of(undefined)),
      finalize(() => {
        this.clearAuthState();

        if (redirectToLogin) {
          void this.router.navigate(['/login']);
        }
      }),
    );
  }

  updateUserSummary(partial: Partial<User>): void {
    const existing = this._currentUser();
    if (existing) {
      this._currentUser.set({ ...existing, ...partial });
    }
  }

  clearAuthState(): void {
    this.accessToken = null;
    this._currentUser.set(null);
  }

  handleSessionExpired(): void {
    this.clearAuthState();
    const currentUrl = this.router.url;
    if (!currentUrl.startsWith('/login') && !currentUrl.startsWith('/register')) {
      void this.router.navigate(['/login'], {
        queryParams: currentUrl && currentUrl !== '/' ? { returnUrl: currentUrl } : undefined,
      });
    }
  }
}
