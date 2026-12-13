import { Skill } from './skill.model';

export interface Job {
  id: string;
  title: string;
  companyName: string;
  location?: string;
  employmentType?: string;
  experienceLevel?: string;
  salaryRange?: string;
  description: string;
  postedAt?: string;
  requiredSkills?: (string | Skill)[];
}

export interface JobFilterParams {
  search?: string;
  company?: string;
  skill?: string;
  employmentType?: string;
  location?: string;
  page?: number;
  pageSize?: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}

/**
 * Job match result returned directly by the backend matching API.
 * The frontend never computes matchPercentage locally.
 */
export interface JobMatch {
  id: string;
  jobId: string;
  jobTitle?: string;
  companyName?: string;
  matchPercentage: number;
  matchedSkills: string[];
  missingSkills: string[];
  recommendations: string[];
  summary?: string;
  matchedAt?: string;
}
