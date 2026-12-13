export interface DashboardRecommendedJob {
  id: string;
  title: string;
  companyName: string;
  location?: string;
  matchPercentage?: number | null;
  matchedSkillsCount?: number;
  requiredSkillsCount?: number;
}

export interface DashboardActivity {
  id: string;
  type?: 'resume' | 'interview' | 'skill' | 'job' | 'profile' | string;
  title: string;
  description?: string;
  timestamp: string;
}

export interface DashboardProgressPoint {
  label: string;
  readinessScore?: number;
  interviewScore?: number;
  jobMatchAverage?: number;
  date?: string;
}

/**
 * Main dashboard summary returned by GET /dashboard.
 * All fields are optional-safe so partial backend DTOs render cleanly.
 */
export interface DashboardData {
  studentName?: string;
  totalSkills: number;
  resumeAnalysisStatus: string;
  latestResumeId?: string | null;
  averageJobMatchPercentage: number | null;
  completedMockInterviews: number;
  averageInterviewScore: number | null;
  readinessScore?: number | null;
  topMissingSkills: string[];
  recentActivities?: DashboardActivity[];
  recommendedJobs?: DashboardRecommendedJob[];
  progressHistory?: DashboardProgressPoint[];
}
