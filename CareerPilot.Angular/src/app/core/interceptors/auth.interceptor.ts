import {
  HttpContextToken,
  HttpErrorResponse,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, switchMap, throwError } from 'rxjs';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api.config';
import { AuthService } from '../services/auth.service';

const RETRY_ATTEMPTED = new HttpContextToken<boolean>(() => false);

function isPublicAuthEndpoint(url: string): boolean {
  return (
    url === API_ENDPOINTS.auth.login ||
    url === API_ENDPOINTS.auth.register ||
    url === API_ENDPOINTS.auth.refresh
  );
}

function isApiRequest(url: string): boolean {
  return url.startsWith(API_BASE_URL);
}

function attachBearerToken(req: HttpRequest<unknown>, token: string): HttpRequest<unknown> {
  return req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  });
}

/**
 * Functional HTTP interceptor:
 * - Attaches in-memory Bearer access token to API requests (excluding login, register, refresh).
 * - On 401 Unauthorized, runs a single coordinated refresh request and retries the failed request once.
 * - Prevents infinite refresh loops using HttpContextToken and redirects to login if refresh fails.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  if (!isApiRequest(req.url)) {
    return next(req);
  }

  const isPublicAuth = isPublicAuthEndpoint(req.url);
  const accessToken = authService.getAccessToken();

  // Never attach Bearer token to /auth/refresh, /auth/login, or /auth/register.
  const outgoingReq = !isPublicAuth && accessToken ? attachBearerToken(req, accessToken) : req;

  return next(outgoingReq).pipe(
    catchError((error: unknown) => {
      if (!(error instanceof HttpErrorResponse) || error.status !== 401) {
        return throwError(() => error);
      }

      // Do not attempt refresh on public auth endpoints, logout, or already-retried requests.
      const isLogout = req.url === API_ENDPOINTS.auth.logout;
      const alreadyRetried = req.context.get(RETRY_ATTEMPTED);

      if (isPublicAuth || isLogout || alreadyRetried) {
        if (alreadyRetried) {
          authService.handleSessionExpired();
        }
        return throwError(() => error);
      }

      return authService.refreshAccessToken().pipe(
        switchMap((newToken) => {
          const retriedReq = attachBearerToken(
            req.clone({
              context: req.context.set(RETRY_ATTEMPTED, true),
            }),
            newToken,
          );
          return next(retriedReq);
        }),
        catchError((refreshErr) => {
          authService.handleSessionExpired();
          return throwError(() => refreshErr);
        }),
      );
    }),
  );
};
