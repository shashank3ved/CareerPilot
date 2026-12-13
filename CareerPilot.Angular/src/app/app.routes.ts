import { Routes } from '@angular/router';
import { authGuard, guestGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'dashboard',
  },
  {
    path: '',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./features/auth/auth-layout/auth-layout').then((m) => m.AuthLayout),
    children: [
      {
        path: 'login',
        title: 'Sign In · CareerPilot',
        loadComponent: () => import('./features/auth/login/login').then((m) => m.Login),
      },
      {
        path: 'register',
        title: 'Create Account · CareerPilot',
        loadComponent: () =>
          import('./features/auth/register/register').then((m) => m.Register),
      },
    ],
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./shared/components/dashboard-layout/dashboard-layout').then(
        (m) => m.DashboardLayout,
      ),
    children: [
      {
        path: 'dashboard',
        title: 'Dashboard · CareerPilot',
        loadComponent: () =>
          import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'profile',
        title: 'Student Profile · CareerPilot',
        loadComponent: () => import('./features/profile/profile').then((m) => m.Profile),
      },
      {
        path: 'skills',
        title: 'Skills Management · CareerPilot',
        loadComponent: () => import('./features/skills/skills').then((m) => m.Skills),
      },
      {
        path: 'resume',
        title: 'Resume Analyzer · CareerPilot',
        loadComponent: () => import('./features/resume/resume').then((m) => m.ResumePage),
      },
      {
        path: 'jobs',
        title: 'Jobs & Matching · CareerPilot',
        loadComponent: () =>
          import('./features/jobs/job-list/job-list').then((m) => m.JobList),
      },
      {
        path: 'jobs/matches/:id',
        title: 'Job Match Result · CareerPilot',
        loadComponent: () =>
          import('./features/jobs/job-match-result/job-match-result').then(
            (m) => m.JobMatchResult,
          ),
      },
      {
        path: 'jobs/:id',
        title: 'Job Details · CareerPilot',
        loadComponent: () =>
          import('./features/jobs/job-detail/job-detail').then((m) => m.JobDetail),
      },
      {
        path: 'interview',
        title: 'Mock Interview · CareerPilot',
        loadComponent: () =>
          import('./features/interview/interview-workspace/interview-workspace').then(
            (m) => m.InterviewWorkspace,
          ),
      },
      {
        path: 'interview/history',
        title: 'Interview History · CareerPilot',
        loadComponent: () =>
          import('./features/interview/interview-history/interview-history').then(
            (m) => m.InterviewHistory,
          ),
      },
      {
        path: 'interview/result/:id',
        title: 'Interview Result · CareerPilot',
        loadComponent: () =>
          import('./features/interview/interview-result/interview-result').then(
            (m) => m.InterviewResultPage,
          ),
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
