/**
 * Standardized API error shape aligned with ASP.NET Core ProblemDetails
 * and custom JSON error responses.
 */
export interface ApiErrorResponse {
  status: number;
  title?: string;
  message: string;
  detail?: string;
  errors?: Record<string, string[]>;
  traceId?: string;
}
