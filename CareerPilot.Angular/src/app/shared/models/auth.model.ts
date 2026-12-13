export interface User {
  id: string;
  fullName: string;
  email: string;
  collegeName?: string;
  graduationYear?: number;
  role?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  confirmPassword?: string;
  collegeName: string;
  graduationYear: number;
}

/**
 * Assumption: Login and Refresh return a short-lived accessToken in JSON.
 * Refresh tokens are NEVER returned in JSON; they are managed by the backend
 * exclusively as HttpOnly cookies.
 */
export interface AuthResponse {
  accessToken: string;
  expiresAt?: string;
  user?: User;
}
