import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import { JobsService } from '../../../core/services/jobs.service';
import { NotificationService } from '../../../core/services/notification.service';
import { parseApiError } from '../../../core/utils/api-error.util';
import { Job, JobMatch, Skill } from '../../../shared/models';
import { LoadingSkeleton } from '../../../shared/components/loading-skeleton/loading-skeleton';
import { ErrorState } from '../../../shared/components/error-state/error-state';
import { EmptyState } from '../../../shared/components/empty-state/empty-state';
import { ProgressBar } from '../../../shared/components/progress-bar/progress-bar';

@Component({
  selector: 'app-job-list',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    LoadingSkeleton,
    ErrorState,
    EmptyState,
    ProgressBar,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
      <div>
        <h1 class="h3 fw-bold mb-1">Jobs &amp; Skill Matching</h1>
        <p class="text-secondary mb-0">
          Browse available openings and run backend skill-based matching against your profile.
        </p>
      </div>
      @if (!loading() && totalCount() > 0) {
        <div class="small text-secondary cp-mono">
          {{ totalCount() }} jobs available
        </div>
      }
    </div>

    <!-- Search & Filter Bar -->
    <form
      [formGroup]="filterForm"
      (ngSubmit)="applyFilters()"
      class="cp-card p-3 p-md-4 mb-4"
    >
      <div class="row g-3 align-items-end">
        <div class="col-12 col-md-5">
          <label for="job-search" class="form-label">Search jobs or companies</label>
          <input
            id="job-search"
            type="search"
            class="form-control"
            formControlName="search"
            placeholder="Frontend Engineer, Data Analyst, Company…"
          />
        </div>
        <div class="col-12 col-sm-6 col-md-3">
          <label for="job-skill-filter" class="form-label">Required skill</label>
          <input
            id="job-skill-filter"
            type="text"
            class="form-control"
            formControlName="skill"
            placeholder="e.g. TypeScript, SQL"
          />
        </div>
        <div class="col-12 col-sm-6 col-md-2">
          <label for="job-type-filter" class="form-label">Type</label>
          <select id="job-type-filter" class="form-select" formControlName="employmentType">
            <option value="">All types</option>
            <option value="Full-Time">Full-Time</option>
            <option value="Internship">Internship</option>
            <option value="Part-Time">Part-Time</option>
            <option value="Contract">Contract</option>
          </select>
        </div>
        <div class="col-12 col-sm-6 col-md-3">
          <label for="job-location-filter" class="form-label">Location</label>
          <input
            id="job-location-filter"
            type="text"
            class="form-control"
            formControlName="location"
            placeholder="e.g. Lucknow, Remote"
          />
        </div>
        <div class="col-12 col-md-2 d-flex gap-2">
          <button type="submit" class="btn-cp-primary flex-fill">
            <i class="bi bi-search" aria-hidden="true"></i>
            <span>Filter</span>
          </button>
          <button
            type="button"
            class="btn-cp-secondary"
            aria-label="Reset job filters"
            (click)="resetFilters()"
          >
            <i class="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    </form>

    @if (loading()) {
      <app-loading-skeleton variant="list" [count]="4" />
    } @else if (errorMessage()) {
      <app-error-state
        title="Unable to load jobs"
        [message]="errorMessage()!"
        (retry)="loadJobs()"
      />
    } @else if (jobs().length === 0) {
      <app-empty-state
        icon="bi-briefcase"
        title="No jobs found"
        description="No job openings matched your current search criteria."
        actionLabel="Reset Filters"
        actionIcon="bi-arrow-counterclockwise"
        (action)="resetFilters()"
      />
    } @else {
      <div class="d-flex flex-column gap-3">
        @for (job of jobs(); track job.id) {
          <article class="cp-card cp-card-interactive p-4">
            <div class="d-flex flex-column flex-lg-row align-items-lg-start justify-content-between gap-3">
              <div class="flex-grow-1 min-w-0">
                <div class="d-flex align-items-center gap-2 flex-wrap mb-1">
                  <h2 class="h5 fw-semibold mb-0">
                    <a
                      [routerLink]="['/jobs', job.id]"
                      class="text-dark text-decoration-none"
                    >
                      {{ job.title }}
                    </a>
                  </h2>
                </div>

                <div class="cp-meta mb-3">
                  <span class="fw-medium text-dark">{{ job.companyName }}</span>
                  @if (job.location) {
                    <span aria-hidden="true">&middot;</span>
                    <span>{{ job.location }}</span>
                  }
                  @if (job.employmentType) {
                    <span aria-hidden="true">&middot;</span>
                    <span>{{ job.employmentType }}</span>
                  }
                  @if (job.salaryRange) {
                    <span aria-hidden="true">&middot;</span>
                    <span class="cp-mono">{{ job.salaryRange }}</span>
                  }
                </div>

                <p class="small text-secondary mb-3" style="max-width: 78ch;">
                  {{ truncateDescription(job.description) }}
                </p>

                @if (skillNames(job.requiredSkills).length > 0) {
                  <div class="d-flex flex-wrap gap-2">
                    @for (skill of skillNames(job.requiredSkills); track skill) {
                      <span class="cp-skill-tag">{{ skill }}</span>
                    }
                  </div>
                }
              </div>

              <div class="d-flex flex-column align-items-stretch align-items-lg-end gap-2 flex-shrink-0" style="min-width: 190px;">
                @if (existingMatchForJob(job.id); as existing) {
                  <div class="w-100 mb-1">
                    <app-progress-bar
                      [value]="existing.matchPercentage"
                      label="Last Match"
                      [height]="6"
                    />
                  </div>
                }

                <div class="d-flex flex-wrap gap-2 justify-content-lg-end">
                  <a
                    [routerLink]="['/jobs', job.id]"
                    class="btn-cp-secondary text-decoration-none"
                  >
                    View Details
                  </a>
                  <button
                    type="button"
                    class="btn-cp-primary"
                    [disabled]="matchingJobId() === job.id"
                    (click)="onMatchJob(job)"
                  >
                    @if (matchingJobId() === job.id) {
                      <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      <span>Matching…</span>
                    } @else {
                      <i class="bi bi-bullseye" aria-hidden="true"></i>
                      <span>Match Job</span>
                    }
                  </button>
                </div>

                @if (existingMatchForJob(job.id); as existing) {
                  <a
                    [routerLink]="['/jobs/matches', existing.id]"
                    class="small text-decoration-none fw-medium text-lg-end"
                  >
                    View saved match report
                  </a>
                }
              </div>
            </div>
          </article>
        }
      </div>

      <!-- Pagination -->
      @if (totalPages() > 1) {
        <nav
          class="d-flex align-items-center justify-content-between mt-4 pt-3 border-top"
          aria-label="Job list pagination"
        >
          <span class="small text-secondary cp-mono">
            Page {{ page() }} of {{ totalPages() }}
          </span>
          <div class="d-flex gap-2">
            <button
              type="button"
              class="btn-cp-secondary btn-sm"
              [disabled]="page() <= 1"
              (click)="goToPage(page() - 1)"
            >
              Previous
            </button>
            <button
              type="button"
              class="btn-cp-secondary btn-sm"
              [disabled]="page() >= totalPages()"
              (click)="goToPage(page() + 1)"
            >
              Next
            </button>
          </div>
        </nav>
      }
    }
  `,
})
export class JobList implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly jobsService = inject(JobsService);
  private readonly notificationService = inject(NotificationService);
  private readonly router = inject(Router);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly jobs = signal<Job[]>([]);
  protected readonly savedMatches = signal<JobMatch[]>([]);
  protected readonly totalCount = signal(0);
  protected readonly page = signal(1);
  protected readonly pageSize = 10;
  protected readonly matchingJobId = signal<string | null>(null);

  protected readonly totalPages = computed(() =>
    Math.max(1, Math.ceil(this.totalCount() / this.pageSize)),
  );

  protected readonly filterForm = this.fb.nonNullable.group({
    search: [''],
    skill: [''],
    employmentType: [''],
    location: [''],
  });

  ngOnInit(): void {
    this.loadJobs();
  }

  protected loadJobs(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    const filters = this.filterForm.getRawValue();
    forkJoin({
      jobsResponse: this.jobsService.getJobs({
        search: filters.search,
        skill: filters.skill,
        employmentType: filters.employmentType,
        location: filters.location,
        page: this.page(),
        pageSize: this.pageSize,
      }),
      matches: this.jobsService.getJobMatches().pipe(catchError(() => of([] as JobMatch[]))),
    }).subscribe({
      next: ({ jobsResponse, matches }) => {
        this.jobs.set(jobsResponse.items);
        this.totalCount.set(jobsResponse.totalCount);
        this.savedMatches.set(matches);
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(parseApiError(err).message);
        this.loading.set(false);
      },
    });
  }

  protected applyFilters(): void {
    this.page.set(1);
    this.loadJobs();
  }

  protected resetFilters(): void {
    this.filterForm.reset({ search: '', skill: '', employmentType: '',location: '', });
    this.page.set(1);
    this.loadJobs();
  }

  protected goToPage(nextPage: number): void {
    if (nextPage < 1 || nextPage > this.totalPages()) return;
    this.page.set(nextPage);
    this.loadJobs();
  }

  protected onMatchJob(job: Job): void {
    this.matchingJobId.set(job.id);
    this.jobsService.matchJob(job.id).subscribe({
      next: (match) => {
        this.matchingJobId.set(null);
        this.notificationService.success(`Job match completed for ${job.title}.`);
        void this.router.navigate(['/jobs/matches', match.id], {
          state: { match },
        });
      },
      error: (err) => {
        this.matchingJobId.set(null);
        this.notificationService.error(parseApiError(err).message);
      },
    });
  }

  protected existingMatchForJob(jobId: string): JobMatch | undefined {
    return this.savedMatches().find((m) => m.jobId === jobId);
  }

  protected skillNames(skills: (string | Skill)[] | undefined): string[] {
    if (!skills) return [];
    return skills.map((s) => (typeof s === 'string' ? s : s.name)).filter(Boolean);
  }

  protected truncateDescription(desc: string): string {
    if (!desc) return '';
    return desc.length > 220 ? `${desc.slice(0, 220).trim()}…` : desc;
  }
}
