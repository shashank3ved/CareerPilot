import { environment } from '../../../environments/environment';

/**
 * Centralized API endpoint definitions matching the ASP.NET Core Web API contract.
 * All paths are relative to API_BASE_URL (default: http://localhost:5004/api).
 */
export const API_BASE_URL = environment.apiBaseUrl;

const encode = (id: string | number): string => encodeURIComponent(String(id));

export const API_ENDPOINTS = {
  auth: {
    csrfToken: `${API_BASE_URL}/auth/csrf-token`,
    register: `${API_BASE_URL}/auth/register`,
    login: `${API_BASE_URL}/auth/login`,
    refresh: `${API_BASE_URL}/auth/refresh`,
    logout: `${API_BASE_URL}/auth/logout`,
    me: `${API_BASE_URL}/auth/me`,
  },
  profile: {
    base: `${API_BASE_URL}/profile`,
  },
  skills: {
    catalog: `${API_BASE_URL}/skills`,
    studentSkills: `${API_BASE_URL}/profile/skills`,
    studentSkillById: (id: string | number) => `${API_BASE_URL}/profile/skills/${encode(id)}`,
  },
  resumes: {
    upload: `${API_BASE_URL}/resumes/upload`,
    list: `${API_BASE_URL}/resumes`,
    byId: (id: string | number) => `${API_BASE_URL}/resumes/${encode(id)}`,
    analyze: (id: string | number) => `${API_BASE_URL}/resumes/${encode(id)}/analyze`,
    analysis: (id: string | number) => `${API_BASE_URL}/resumes/${encode(id)}/analysis`,
  },
  jobs: {
    list: `${API_BASE_URL}/jobs`,
    byId: (id: string | number) => `${API_BASE_URL}/jobs/${encode(id)}`,
    skills: (id: string | number) => `${API_BASE_URL}/jobs/${encode(id)}/skills`,
    match: (id: string | number) => `${API_BASE_URL}/jobs/${encode(id)}/match`,
    matches: `${API_BASE_URL}/jobs/matches`,
    matchById: (id: string | number) => `${API_BASE_URL}/jobs/matches/${encode(id)}`,
  },
  interviews: {
    topics: `${API_BASE_URL}/interviews/topics`,
    questions: `${API_BASE_URL}/interviews/questions`,
    start: `${API_BASE_URL}/interviews/start`,
    answers: (id: string | number) => `${API_BASE_URL}/interviews/${encode(id)}/answers`,
    complete: (id: string | number) => `${API_BASE_URL}/interviews/${encode(id)}/complete`,
    history: `${API_BASE_URL}/interviews/history`,
    result: (id: string | number) => `${API_BASE_URL}/interviews/${encode(id)}/result`,
  },
  dashboard: {
    summary: `${API_BASE_URL}/dashboard`,
    activity: `${API_BASE_URL}/dashboard/activity`,
    progress: `${API_BASE_URL}/dashboard/progress`,
  },
} as const;
