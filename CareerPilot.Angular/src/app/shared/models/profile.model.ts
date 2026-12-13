export interface StudentProfile {
  id?: string;
  fullName: string;
  email: string;
  collegeName: string;
  graduationYear: number;
  bio?: string | null;
  updatedAt?: string;
}

export interface UpdateProfileRequest {
  fullName: string;
  collegeName: string;
  graduationYear: number;
  bio?: string | null;
}
