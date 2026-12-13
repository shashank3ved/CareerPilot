import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import { JobsService } from '../../../core/services/jobs.service';
import { NotificationService } from '../../../core/services/notification.service';
import { parseApiError } from '../../../core/utils/api-error.util';
import { Job, Skill } from '../../../shared/models';
import { LoadingSkeleton } from '../../../shared/components/loading-skeleton/loading-skeleton';
import { ErrorState } from '../../../shared/components/error-state/error-state';

@Component({
  selector: 'app-job-detail',
  imports: [RouterLink, LoadingSkeleton, ErrorState],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mb-3">
      <a routerLink="/jobs" class="small text-decoration-none d-inline-flex align-items-center gap-1 text-secondary">
        <i class="bi bi-arrow-left" aria-hidden="true"></i>
        <span>Back to Jobs</span>
      </a>
    </div>

    @if (loading()) {
      <app-loading-skeleton variant="detail" />
    } @else if (errorMessage()) {
      <app-error-state
        title="Unable to load job details"
        [message]="errorMessage()!"
        (retry)="loadJob()"
      />
    } @else if (job(); as detail) {
      <div class="cp-card p-4 p-md-5">
        <div class="d-flex flex-column flex-md-row align-items-md-start justify-content-between gap-3 pb-4 mb-4 border-bottom">
          <div>
            <h1 class="h3 fw-bold mb-2">{{ detail.title }}</h1>
            <div class="cp-meta">
              <span class="fw-semibold text-dark">{{ detail.companyName }}</span>
              @if (detail.location) {
                <span aria-hidden="true">&middot;</span>
                <span>{{ detail.location }}</span>
              }
              @if (detail.employmentType) {
                <span aria-hidden="true">&middot;</span>
                <span>{{ detail.employmentType }}</span>
              }
              @if (detail.experienceLevel) {
                <span aria-hidden="true">&middot;</span>
                <span>{{ detail.experienceLevel }}</span>
              }
              @if (detail.salaryRange) {
                <span aria-hidden="true">&middot;</span>
                <span class="cp-mono">{{ detail.salaryRange }}</span>
              }
            </div>
          </div>

          <button
            type="button"
            class="btn-cp-primary flex-shrink-0"
            [disabled]="matching()"
            (click)="onMatchJob()"
          >
            @if (matching()) {
              <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
              <span>Running Match…</span>
            } @else {
              <i class="bi bi-bullseye" aria-hidden="true"></i>
              <span>Match My Profile</span>
            }
          </button>
        </div>

        <div class="row g-4">
          <div class="col-12 col-lg-8">
            <h2 class="h6 fw-semibold mb-2">Role Description</h2>
            <p class="text-secondary mb-0" style="white-space: pre-line; max-width: 72ch;">
              {{ detail.description }}
            </p>
          </div>

          <div class="col-12 col-lg-4">
            <h2 class="h6 fw-semibold mb-3">Required Skills</h2>
            @if (requiredSkills().length === 0) {
              <p class="small text-secondary mb-0">
                No specific required skills listed for this opening.
              </p>
            } @else {
              <div class="d-flex flex-wrap gap-2">
                @for (skill of requiredSkills(); track skill) {
                  <span class="cp-skill-tag cp-skill-tag-accent">{{ skill }}</span>
                }
              </div>
            }
          </div>
        </div>
      </div>
    }
  `,
})
export class JobDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly jobsService = inject(JobsService);
  private readonly notificationService = inject(NotificationService);

  protected readonly loading = signal(true);
  protected readonly matching = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly job = signal<Job | null>(null);
  protected readonly requiredSkills = signal<string[]>([]);

  private jobId = '';

  ngOnInit(): void {
    this.jobId = this.route.snapshot.paramMap.get('id') ?? '';
    if (!this.jobId) {
      this.errorMessage.set('Invalid job identifier.');
      this.loading.set(false);
      return;
    }
    this.loadJob();
  }

  protected loadJob(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    forkJoin({
      detail: this.jobsService.getJobById(this.jobId),
      skills: this.jobsService
        .getJobSkills(this.jobId)
        .pipe(catchError(() => of([] as (string | Skill)[]))),
    }).subscribe({
      next: ({ detail, skills }) => {
        this.job.set(detail);
        const source = skills.length > 0 ? skills : (detail.requiredSkills ?? []);
        this.requiredSkills.set(
          source.map((s) => (typeof s === 'string' ? s : s.name)).filter(Boolean),
        );
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(parseApiError(err).message);
        this.loading.set(false);
      },
    });
  }

  protected onMatchJob(): void {
    const current = this.job();
    if (!current || this.matching()) return;

    this.matching.set(true);
    this.jobsService.matchJob(current.id).subscribe({
      next: (match) => {
        this.matching.set(false);
        this.notificationService.success('Skill match report generated.');
        void this.router.navigate(['/jobs/matches', match.id], {
          state: { match },
        });
      },
      error: (err) => {
        this.matching.set(false);
        this.notificationService.error(parseApiError(err).message);
      },
    });
  }
}
