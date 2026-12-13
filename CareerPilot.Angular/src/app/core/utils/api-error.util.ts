import { ApiErrorResponse } from '../../shared/models';

export interface HttpErrorLike {
  status?: number;
  message?: string;
  error?: unknown;
}

/**
 * Normalizes Angular HttpErrorResponse or unknown errors into a clean ApiErrorResponse
 * compatible with ASP.NET Core ProblemDetails and custom error payloads.
 */
export function parseApiError(error: unknown): ApiErrorResponse {
  if (!error || typeof error !== 'object') {
    return {
      status: 0,
      message: 'An unexpected error occurred. Please try again.',
    };
  }

  const httpErr = error as HttpErrorLike;
  const status = typeof httpErr.status === 'number' ? httpErr.status : 0;
  const body = httpErr.error;

  if (status === 0) {
    return {
      status: 0,
      title: 'Server Unavailable',
      message:
        'Unable to reach the CareerPilot API server. Verify the backend is running and reachable.',
    };
  }

  if (body && typeof body === 'object') {
    const record = body as Record<string, unknown>;
    const validationErrors = extractValidationErrors(record['errors']);
    const firstValidationMessage = validationErrors
      ? Object.values(validationErrors).flat()[0]
      : undefined;

    const message =
      (typeof record['message'] === 'string' && record['message']) ||
      (typeof record['detail'] === 'string' && record['detail']) ||
      firstValidationMessage ||
      (typeof record['title'] === 'string' && record['title']) ||
      defaultMessageForStatus(status);

    return {
      status,
      title: typeof record['title'] === 'string' ? record['title'] : undefined,
      detail: typeof record['detail'] === 'string' ? record['detail'] : undefined,
      message,
      errors: validationErrors,
      traceId: typeof record['traceId'] === 'string' ? record['traceId'] : undefined,
    };
  }

  if (typeof body === 'string' && body.trim().length > 0) {
    return {
      status,
      message: body.trim(),
    };
  }

  return {
    status,
    message: defaultMessageForStatus(status),
  };
}

function extractValidationErrors(value: unknown): Record<string, string[]> | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return undefined;
  }

  const result: Record<string, string[]> = {};
  for (const [key, val] of Object.entries(value as Record<string, unknown>)) {
    if (Array.isArray(val)) {
      const messages = val.filter((item): item is string => typeof item === 'string');
      if (messages.length > 0) {
        result[key] = messages;
      }
    } else if (typeof val === 'string') {
      result[key] = [val];
    }
  }

  return Object.keys(result).length > 0 ? result : undefined;
}

export function defaultMessageForStatus(status: number): string {
  switch (status) {
    case 400:
      return 'The request was invalid. Please review the form inputs and try again.';
    case 401:
      return 'Your session has expired or credentials are invalid. Please sign in again.';
    case 403:
      return 'You do not have permission to perform this action.';
    case 404:
      return 'The requested resource could not be found.';
    case 409:
      return 'A conflict occurred with an existing record.';
    case 422:
      return 'The submitted information could not be processed.';
    case 429:
      return 'Too many requests. Please wait a moment before trying again.';
    default:
      if (status >= 500) {
        return 'The server encountered an internal error. Please try again shortly.';
      }
      return 'Something went wrong while communicating with the server.';
  }
}
