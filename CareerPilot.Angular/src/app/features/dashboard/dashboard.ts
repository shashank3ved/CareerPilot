import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import { Chart, registerables } from 'chart.js';
import { AuthService } from '../../core/services/auth.service';
import { DashboardService } from '../../core/services/dashboard.service';
import { parseApiError } from '../../core/utils/api-error.util';
import {
  DashboardActivity,
  DashboardData,
  DashboardProgressPoint,
} from '../../shared/models';
import { LoadingSkeleton } from '../../shared/components/loading-skeleton/loading-skeleton';
import { ErrorState } from '../../shared/components/error-state/error-state';
import { EmptyState } from '../../shared/components/empty-state/empty-state';
import { ProgressBar } from '../../shared/components/progress-bar/progress-bar';
import { RelativeTimePipe } from '../../shared/pipes/relative-time.pipe';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, LoadingSkeleton, ErrorState, EmptyState, ProgressBar, RelativeTimePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Header Row -->
    <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
      <div>
        <h1 class="h3 fw-bold mb-1">Welcome back, {{ studentName() }}</h1>
        <p class="text-secondary mb-0">
          Monitor your skills, resume analysis, job matches, and mock interview progress.
        </p>
      </div>
      <div class="d-flex flex-wrap align-items-center gap-2">
        <a routerLink="/resume" class="btn-cp-secondary text-decoration-none">
          <i class="bi bi-file-earmark-arrow-up" aria-hidden="true"></i>
          <span>Upload Resume</span>
        </a>
        <a routerLink="/interview" class="btn-cp-primary text-decoration-none">
          <i class="bi bi-mic" aria-hidden="true"></i>
          <span>Start Mock Interview</span>
        </a>
      </div>
    </div>

    @if (loading()) {
      <div class="d-flex flex-column gap-4">
        <app-loading-skeleton variant="cards" [count]="4" />
        <app-loading-skeleton variant="detail" />
      </div>
    } @else if (errorMessage()) {
      <app-error-state
        title="Unable to load dashboard"
        [message]="errorMessage()!"
        (retry)="loadDashboard()"
      />
    } @else if (dashboard(); as data) {
      <!-- KPI Row -->
      <section class="row g-3 mb-4" aria-label="Career readiness overview">
        <div class="col-12 col-sm-6 col-xl">
          <div class="cp-card p-4 h-100">
            <div class="small text-secondary mb-2">Total Skills</div>
            <div class="h3 fw-bold cp-mono mb-1">{{ data.totalSkills }}</div>
            <a routerLink="/skills" class="small text-decoration-none fw-medium">
              Manage skills
            </a>
          </div>
        </div>

        <div class="col-12 col-sm-6 col-xl">
          <div class="cp-card p-4 h-100">
            <div class="small text-secondary mb-2">Resume Analysis</div>
            <div class="h5 fw-bold mb-2">{{ data.resumeAnalysisStatus || 'Not uploaded' }}</div>
            <a routerLink="/resume" class="small text-decoration-none fw-medium">
              Open analyzer
            </a>
          </div>
        </div>

        <div class="col-12 col-sm-6 col-xl">
          <div class="cp-card p-4 h-100">
            <div class="small text-secondary mb-2">Average Job Match</div>
            <div class="h3 fw-bold cp-mono mb-1">
              @if (data.averageJobMatchPercentage !== null && data.averageJobMatchPercentage !== undefined) {
                {{ data.averageJobMatchPercentage }}%
              } @else {
                —
              }
            </div>
            <a routerLink="/jobs" class="small text-decoration-none fw-medium">
              Explore jobs
            </a>
          </div>
        </div>

        <div class="col-12 col-sm-6 col-xl">
          <div class="cp-card p-4 h-100">
            <div class="small text-secondary mb-2">Completed Interviews</div>
            <div class="h3 fw-bold cp-mono mb-1">{{ data.completedMockInterviews }}</div>
            <a routerLink="/interview/history" class="small text-decoration-none fw-medium">
              View history
            </a>
          </div>
        </div>

        <div class="col-12 col-sm-6 col-xl">
          <div class="cp-card p-4 h-100">
            <div class="small text-secondary mb-2">Avg. Interview Score</div>
            <div class="h3 fw-bold cp-mono mb-1">
              @if (data.averageInterviewScore !== null && data.averageInterviewScore !== undefined) {
                {{ data.averageInterviewScore*10 }}%
              } @else {
                —
              }
            </div>
            <a routerLink="/interview" class="small text-decoration-none fw-medium">
              Practice now
            </a>
          </div>
        </div>
      </section>

      <!-- Main Analytics & Missing Skills Row -->
      <section class="row g-4 mb-4">
        <div class="col-12 col-lg-8">
          <div class="cp-card p-4 h-100">
            <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 mb-3">
              <div>
                <h2 class="h5 fw-semibold mb-1">Career Readiness Progress</h2>
                <p class="small text-secondary mb-0">
                  Readiness score, interview performance, and job match trends from your backend progress history.
                </p>
              </div>
              @if (data.readinessScore !== null && data.readinessScore !== undefined) {
                <div class="text-sm-end flex-shrink-0 text-nowrap">
                  <div class="small text-secondary">Current Readiness</div>
                  <div class="h5 fw-bold cp-mono mb-0" style="color: var(--cp-indigo);">
                    {{ data.readinessScore }}%
                  </div>
                </div>
              }
            </div>

            @if (progressPoints().length === 0) {
              <div class="py-5 text-center text-secondary small">
                No progress history recorded yet. Complete a resume review, job match, or mock interview to chart your trend.
              </div>
            } @else {
              <div style="position: relative; height: 280px;" data-testid="readiness-chart-container">
                <canvas #progressCanvas aria-label="Career readiness progress chart"></canvas>
              </div>
            }
          </div>
        </div>

        <div class="col-12 col-lg-4">
          <div class="cp-card p-4 h-100 d-flex flex-column">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <h2 class="h5 fw-semibold mb-0">Top Missing Skills</h2>
              <a routerLink="/skills" class="small text-decoration-none fw-medium">Update</a>
            </div>
            <p class="small text-secondary mb-3">
              Frequently requested skills missing from your current profile.
            </p>

            @if (!data.topMissingSkills || data.topMissingSkills.length === 0) {
              <div class="py-4 text-center text-secondary small my-auto">
                No skill gaps reported yet. Run a resume review or job match to identify gaps.
              </div>
            } @else {
              <div class="d-flex flex-wrap gap-2 mb-3">
                @for (skill of data.topMissingSkills; track skill) {
                  <span class="cp-skill-tag cp-skill-tag-missing">{{ skill }}</span>
                }
              </div>
              <div class="mt-auto pt-3 border-top">
                <a routerLink="/skills" class="btn-cp-secondary w-100 text-decoration-none">
                  <i class="bi bi-plus-lg" aria-hidden="true"></i>
                  <span>Add Skills to Profile</span>
                </a>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Recommended Jobs & Recent Activity Row -->
      <section class="row g-4">
        <div class="col-12 col-lg-7">
          <div class="cp-card p-4 h-100">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <h2 class="h5 fw-semibold mb-0">Recommended Jobs</h2>
              <a routerLink="/jobs" class="small text-decoration-none fw-medium">View all jobs</a>
            </div>

            @if (!data.recommendedJobs || data.recommendedJobs.length === 0) {
              <div class="py-4 text-center text-secondary small">
                No recommended jobs available yet. Add skills and explore the Jobs board to find matches.
              </div>
            } @else {
              <div class="d-flex flex-column divide-y">
                @for (job of data.recommendedJobs; track job.id) {
                  <div class="py-3 border-bottom d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
                    <div class="min-w-0 flex-grow-1">
                      <a
                        [routerLink]="['/jobs', job.id]"
                        class="fw-semibold text-dark text-decoration-none d-block text-truncate"
                      >
                        {{ job.title }}
                      </a>
                      <div class="cp-meta mt-1">
                        <span>{{ job.companyName }}</span>
                        @if (job.location) {
                          <span aria-hidden="true">&middot;</span>
                          <span>{{ job.location }}</span>
                        }
                      </div>
                    </div>

                    <div class="d-flex align-items-center gap-3 flex-shrink-0">
                      @if (job.matchPercentage !== null && job.matchPercentage !== undefined) {
                        <div style="width: 120px;">
                          <app-progress-bar
                            [value]="job.matchPercentage"
                            label="Match"
                            [height]="6"
                          />
                        </div>
                      }
                      <a
                        [routerLink]="['/jobs', job.id]"
                        class="btn-cp-secondary btn-sm text-decoration-none"
                      >
                        Details
                      </a>
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        </div>

        <div class="col-12 col-lg-5">
          <div class="cp-card p-4 h-100">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <h2 class="h5 fw-semibold mb-0">Recent Activity</h2>
              <button
                type="button"
                class="btn btn-link btn-sm p-0 text-decoration-none"
                (click)="loadDashboard()"
              >
                Refresh
              </button>
            </div>

            @if (activities().length === 0) {
              <div class="py-4 text-center text-secondary small">
                No recent activity recorded yet.
              </div>
            } @else {
              <div class="d-flex flex-column">
                @for (item of activities(); track item.id) {
                  <div class="py-3 border-bottom d-flex align-items-start gap-3">
                    <div
                      class="d-flex align-items-center justify-content-center rounded-2 flex-shrink-0 mt-1"
                      style="width: 32px; height: 32px; background-color: var(--cp-surface-subtle); color: var(--cp-indigo);"
                    >
                      <i class="bi {{ activityIcon(item.type) }}" aria-hidden="true"></i>
                    </div>
                    <div class="min-w-0 flex-grow-1">
                      <div class="small fw-medium text-dark">{{ item.title }}</div>
                      @if (item.description) {
                        <div class="text-secondary" style="font-size: 0.8125rem;">
                          {{ item.description }}
                        </div>
                      }
                      <div class="text-secondary cp-mono mt-1" style="font-size: 0.75rem;">
                        {{ item.timestamp | relativeTime }}
                      </div>
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </section>
    } @else {
      <app-empty-state
        icon="bi-speedometer2"
        title="No dashboard data yet"
        description="Complete your profile and upload a resume to populate your career readiness metrics."
        actionLabel="Update Profile"
        actionIcon="bi-person"
      />
    }
  `,
})
export class Dashboard implements OnInit, OnDestroy {
  private readonly dashboardService = inject(DashboardService);
  private readonly authService = inject(AuthService);
  private readonly platformId = inject(PLATFORM_ID);

  private readonly progressCanvas = viewChild<ElementRef<HTMLCanvasElement>>('progressCanvas');
  private chartInstance: Chart | null = null;

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly dashboard = signal<DashboardData | null>(null);
  protected readonly activities = signal<DashboardActivity[]>([]);
  protected readonly progressPoints = signal<DashboardProgressPoint[]>([]);

  protected readonly studentName = computed(
    () => this.dashboard()?.studentName || this.authService.currentUser()?.fullName || 'Student',
  );

  constructor() {
    effect(() => {
      const canvasRef = this.progressCanvas();
      const points = this.progressPoints();
      if (isPlatformBrowser(this.platformId) && canvasRef && points.length > 0) {
        this.renderChart(canvasRef.nativeElement, points);
      }
    });
  }

  ngOnInit(): void {
    this.loadDashboard();
  }

  ngOnDestroy(): void {
    this.destroyChart();
  }

  protected loadDashboard(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    forkJoin({
      summary: this.dashboardService.getDashboardSummary(),
      activity: this.dashboardService.getRecentActivity().pipe(catchError(() => of(null))),
      progress: this.dashboardService.getProgressHistory().pipe(catchError(() => of(null))),
    }).subscribe({
      next: ({ summary, activity, progress }) => {
        this.dashboard.set(summary);
        this.activities.set(activity ?? summary.recentActivities ?? []);
        this.progressPoints.set(progress ?? summary.progressHistory ?? []);
        this.loading.set(false);
      },
      error: (err) => {
        const parsed = parseApiError(err);
        this.errorMessage.set(parsed.message);
        this.loading.set(false);
      },
    });
  }

  protected activityIcon(type: string | undefined): string {
    switch (type) {
      case 'resume':
        return 'bi-file-earmark-text';
      case 'interview':
        return 'bi-mic';
      case 'job':
        return 'bi-briefcase';
      case 'skill':
        return 'bi-layers';
      default:
        return 'bi-activity';
    }
  }

  private renderChart(canvas: HTMLCanvasElement, points: DashboardProgressPoint[]): void {
    this.destroyChart();

    const labels = points.map((p) => p.label || p.date || '');
    const readinessData = points.map((p) => p.readinessScore ?? null);
    const interviewData = points.map((p) => p.interviewScore !== null && p.interviewScore !== undefined ? p.interviewScore * 10 : null );
    const jobMatchData = points.map((p) => p.jobMatchAverage ?? null);

    const datasets = [];
    if (readinessData.some((v) => v !== null)) {
      datasets.push({
        label: 'Readiness Score',
        data: readinessData,
        borderColor: '#3730a3',
        backgroundColor: 'rgba(55, 48, 163, 0.08)',
        pointBackgroundColor: '#3730a3',
        fill: true,
        tension: 0.3,
        borderWidth: 2,
        pointRadius: 3,
      });
    }
    if (interviewData.some((v) => v !== null)) {
      datasets.push({
        label: 'Interview Score',
        data: interviewData,
        borderColor: '#15803d',
        backgroundColor: '#15803d',
        pointBackgroundColor: '#15803d',
        fill: false,
        tension: 0.3,
        borderWidth: 2,
        pointRadius: 3,
      });
    }
    if (jobMatchData.some((v) => v !== null)) {
      datasets.push({
        label: 'Job Match Avg',
        data: jobMatchData,
        borderColor: '#0f172a',
        backgroundColor: '#0f172a',
        pointBackgroundColor: '#0f172a',
        fill: false,
        borderDash: [4, 4],
        tension: 0.3,
        borderWidth: 2,
        pointRadius: 3,
      });
    }

    this.chartInstance = new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets,
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              pointStyle: 'circle',
              boxWidth: 7,
              boxHeight: 7,
              padding: 18,
              color: '#475569',
              font: {
                family: "'DM Sans', sans-serif",
                size: 12,
              },
            },
          },
        },
        scales: {
          y: {
            min: 0,
            max: 100,
            grid: {
              color: '#f1f5f9',
            },
            ticks: {
              color: '#64748b',
              callback: (value) => `${value}%`,
            },
          },
          x: {
            grid: {
              display: false,
            },
            ticks: {
              color: '#64748b',
            },
          },
        },
      },
    });
  }

  private destroyChart(): void {
    if (this.chartInstance) {
      this.chartInstance.destroy();
      this.chartInstance = null;
    }
  }
}
