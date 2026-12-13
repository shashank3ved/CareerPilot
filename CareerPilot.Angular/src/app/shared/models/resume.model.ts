export type ResumeAnalysisStatus = 'Pending' | 'Processing' | 'Completed' | 'Failed' | 'NotAnalyzed';

export interface Resume {
  id: string;
  fileName: string;
  fileSize?: number;
  contentType?: string;
  uploadedAt: string;
  analysisStatus?: ResumeAnalysisStatus;
  hasAnalysis?: boolean;
}

export interface ResumeAnalysis {
  id?: string;
  resumeId: string;
  targetRole: string;
  createdAt?: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  detectedSkills: string[];
  missingSkills: string[];
  improvementSuggestions: string[];
  overallFeedback: string;
  score?: number | null;
}
