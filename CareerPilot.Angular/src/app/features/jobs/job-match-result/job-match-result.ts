import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { JobsService } from '../../../core/services/jobs.service';
import { parseApiError } from '../../../core/utils/api-error.util';
import { JobMatch } from '../../../shared/models';
import { LoadingSkeleton } from '../../../shared/components/loading-skeleton/loading-skeleton';
import { ErrorState } from '../../../shared/components/error-state/error-state';
import { ProgressBar } from '../../../shared/components/progress-bar/progress-bar';

@Component({
  selector: 'app-job-match-result',
  imports: [RouterLink, LoadingSkeleton, ErrorState, ProgressBar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mb-3 d-flex align-items-center justify-content-between">
      <a routerLink="/jobs" class="small text-decoration-none d-inline-flex align-items-center gap-1 text-secondary">
        <i class="bi bi-arrow-left" aria-hidden="true"></i>
        <span>Back to Jobs</span>
      </a>
      @if (match()?.jobId) {
        <a [routerLink]="['/jobs', match()!.jobId]" class="small text-decoration-none fw-medium">
          View Job Posting
        </a>
      }
    </div>

    @if (loading()) {
      <app-loading-skeleton variant="detail" />
    } @else if (errorMessage()) {
      <app-error-state
        title="Unable to load job match result"
        [message]="errorMessage()!"
        (retry)="loadMatch()"
      />
    } @else if (match(); as result) {
      <div class="cp-card p-4 p-md-5">
        <div class="row g-4 align-items-center pb-4 mb-4 border-bottom">
          <div class="col-12 col-md-7">
            <div class="small text-secondary mb-1">Skill Match Report</div>
            <h1 class="h3 fw-bold mb-1">
              {{ result.jobTitle || 'Job Match Result' }}
            </h1>
            @if (result.companyName) {
              <div class="text-secondary">{{ result.companyName }}</div>
            }
          </div>

          <div class="col-12 col-md-5">
            <div class="p-3 rounded-3" style="background-color: var(--cp-canvas); border: 1px solid var(--cp-border);">
              <app-progress-bar
                [value]="result.matchPercentage"
                label="Overall Skill Match"
                [height]="10"
              />
            </div>
          </div>
        </div>

        @if (result.summary) {
          <div class="mb-4">
            <h2 class="h6 fw-semibold mb-2">Match Summary</h2>
            <p class="text-secondary mb-0" style="max-width: 72ch;">{{ result.summary }}</p>
          </div>
        }

        <div class="row g-4 mb-4">
          <div class="col-12 col-md-6">
            <h2 class="h6 fw-semibold mb-3">
              Matched Skills
              <span class="small text-secondary cp-mono fw-normal ms-1">
                ({{ result.matchedSkills.length }})
              </span>
            </h2>
            @if (result.matchedSkills.length === 0) {
              <p class="small text-secondary mb-0">No matched skills reported.</p>
            } @else {
              <div class="d-flex flex-wrap gap-2">
                @for (skill of result.matchedSkills; track skill) {
                  <span class="cp-skill-tag cp-skill-tag-matched">
                    <i class="bi bi-check2" aria-hidden="true"></i>
                    <span>{{ skill }}</span>
                  </span>
                }
              </div>
            }
          </div>

          <div class="col-12 col-md-6">
            <h2 class="h6 fw-semibold mb-3">
              Missing Skills
              <span class="small text-secondary cp-mono fw-normal ms-1">
                ({{ result.missingSkills.length }})
              </span>
            </h2>
            @if (result.missingSkills.length === 0) {
              <p class="small text-secondary mb-0">
                You match all required skills for this position.
              </p>
            } @else {
              <div class="d-flex flex-wrap gap-2">
                @for (skill of result.missingSkills; track skill) {
                  <span class="cp-skill-tag cp-skill-tag-missing">
                    <i class="bi bi-dash" aria-hidden="true"></i>
                    <span>{{ skill }}</span>
                  </span>
                }
              </div>
            }
          </div>
        </div>

        <div class="pt-4 border-top">
          <h2 class="h6 fw-semibold mb-3">Skill Improvement Recommendations</h2>
          @if (!result.recommendations || result.recommendations.length === 0) {
            <p class="small text-secondary mb-0">
              No additional recommendations returned for this match.
            </p>
          } @else {
            <ul class="small text-secondary ps-3 mb-0 d-flex flex-column gap-2">
              @for (rec of result.recommendations; track rec) {
                <li>{{ rec }}</li>
              }
            </ul>
          }
        </div>

        <div class="d-flex flex-wrap gap-2 mt-4 pt-4 border-top">
          <a routerLink="/skills" class="btn-cp-primary text-decoration-none">
            <i class="bi bi-layers" aria-hidden="true"></i>
            <span>Update My Skills</span>
          </a>
          <a routerLink="/jobs" class="btn-cp-secondary text-decoration-none">
            <span>Browse More Jobs</span>
          </a>
        </div>
      </div>
    }
  `,
})
export class JobMatchResult implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly jobsService = inject(JobsService);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly match = signal<JobMatch | null>(null);

  private matchId = '';

  ngOnInit(): void {
    this.matchId = this.route.snapshot.paramMap.get('id') ?? '';
    const navState = this.router.getCurrentNavigation()?.extras.state as
      | { match?: JobMatch }
      | undefined;
    const historyState =
      typeof history !== 'undefined'
        ? (history.state as { match?: JobMatch } | undefined)
        : undefined;
    const passedMatch = navState?.match ?? historyState?.match;

    if (passedMatch && String(passedMatch.id) === String(this.matchId)) {
      this.match.set(passedMatch);
      this.loading.set(false);
      return;
    }

    if (!this.matchId) {
      this.errorMessage.set('Invalid match identifier.');
      this.loading.set(false);
      return;
    }

    this.loadMatch();
  }

  protected loadMatch(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.jobsService.getJobMatchById(this.matchId).subscribe({
      next: (data) => {
        this.match.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(parseApiError(err).message);
        this.loading.set(false);
      },
    });
  }
}
