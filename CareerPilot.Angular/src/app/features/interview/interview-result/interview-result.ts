import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { InterviewService } from '../../../core/services/interview.service';
import { parseApiError } from '../../../core/utils/api-error.util';
import { InterviewResult } from '../../../shared/models';
import { LoadingSkeleton } from '../../../shared/components/loading-skeleton/loading-skeleton';
import { ErrorState } from '../../../shared/components/error-state/error-state';
import { ProgressBar } from '../../../shared/components/progress-bar/progress-bar';

@Component({
  selector: 'app-interview-result',
  imports: [RouterLink, LoadingSkeleton, ErrorState, ProgressBar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="mb-3 d-flex align-items-center justify-content-between">
      <a
        routerLink="/interview/history"
        class="small text-decoration-none d-inline-flex align-items-center gap-1 text-secondary"
      >
        <i class="bi bi-arrow-left" aria-hidden="true"></i>
        <span>Interview History</span>
      </a>
      <a routerLink="/interview" class="small text-decoration-none fw-medium">
        Start New Interview
      </a>
    </div>

    @if (loading()) {
      <app-loading-skeleton variant="detail" />
    } @else if (errorMessage()) {
      <app-error-state
        title="Unable to load interview result"
        [message]="errorMessage()!"
        (retry)="loadResult()"
      />
    } @else if (result(); as report) {
      <div class="d-flex flex-column gap-4">
        <!-- Summary Header Card -->
        <section class="cp-card p-4 p-md-5">
          <div class="row g-4 align-items-center pb-4 mb-4 border-bottom">
            <div class="col-12 col-md-7">
              <div class="cp-meta mb-1">
                <span>{{ report.difficulty }} Difficulty</span>
                @if (report.completedAt) {
                  <span aria-hidden="true">&middot;</span>
                  <span>{{ formatDate(report.completedAt) }}</span>
                }
              </div>
              <h1 class="h3 fw-bold mb-0">{{ report.topic }}</h1>
            </div>

            <div class="col-12 col-md-5">
              <div
                class="p-3 rounded-3"
                style="background-color: var(--cp-canvas); border: 1px solid var(--cp-border);"
              >
                <app-progress-bar
                  [value]="scorePercentage(report.overallScore, report.maxScore)"
                  label="Overall Interview Score"
                  [height]="10"
                />
              </div>
            </div>
          </div>

          <div class="mb-4">
            <h2 class="h6 fw-semibold mb-2">Overall Feedback</h2>
            <p class="text-secondary mb-0" style="max-width: 75ch;">
              {{ report.overallFeedback }}
            </p>
          </div>

          <div class="row g-4">
            <div class="col-12 col-md-6">
              <h2 class="h6 fw-semibold mb-2">Strengths</h2>
              @if (!report.strengths || report.strengths.length === 0) {
                <p class="small text-secondary mb-0">No specific strengths highlighted.</p>
              } @else {
                <ul class="small text-secondary ps-3 mb-0 d-flex flex-column gap-2">
                  @for (s of report.strengths; track s) {
                    <li>{{ s }}</li>
                  }
                </ul>
              }
            </div>

            <div class="col-12 col-md-6">
              <h2 class="h6 fw-semibold mb-2">Improvement Areas</h2>
              @if (!report.improvementAreas || report.improvementAreas.length === 0) {
                <p class="small text-secondary mb-0">No improvement areas reported.</p>
              } @else {
                <ul class="small text-secondary ps-3 mb-0 d-flex flex-column gap-2">
                  @for (area of report.improvementAreas; track area) {
                    <li>{{ area }}</li>
                  }
                </ul>
              }
            </div>
          </div>
        </section>

        <!-- Question-by-Question Evaluation -->
        <section class="cp-card p-4 p-md-5">
          <h2 class="h5 fw-semibold mb-4">Question-Wise Evaluation</h2>

          @if (!report.questionResults || report.questionResults.length === 0) {
            <p class="small text-secondary mb-0">
              No question-level breakdown was returned by the backend.
            </p>
          } @else {
            <div class="d-flex flex-column gap-4">
              @for (item of report.questionResults; track item.questionId; let idx = $index) {
                <div class="pb-4 border-bottom">
                  <div class="d-flex flex-column flex-sm-row align-items-sm-start justify-content-between gap-2 mb-2">
                    <h3 class="h6 fw-semibold mb-0">
                      {{ idx + 1 }}. {{ item.questionText }}
                    </h3>
                    <span class="cp-mono small fw-semibold flex-shrink-0" style="color: var(--cp-indigo);">
                      Score: {{ item.score }} / {{ item.maxScore ?? 100 }}
                    </span>
                  </div>

                  @if (item.submittedAnswer) {
                    <div class="mt-2">
                      <div class="small fw-medium text-dark mb-1">Your Answer</div>
                      <p class="small text-secondary mb-0" style="white-space: pre-line;">
                        {{ item.submittedAnswer }}
                      </p>
                    </div>
                  }

                  @if (item.feedback) {
                    <div class="mt-3">
                      <div class="small fw-medium text-dark mb-1">Evaluation Feedback</div>
                      <p class="small text-secondary mb-0">{{ item.feedback }}</p>
                    </div>
                  }

                  @if (item.suggestedAnswer) {
                    <div
                      class="mt-3 p-3 rounded-3"
                      style="background-color: var(--cp-canvas); border: 1px solid var(--cp-border);"
                    >
                      <div class="small fw-semibold mb-1" style="color: var(--cp-indigo);">
                        Suggested Stronger Answer
                      </div>
                      <p class="small text-secondary mb-0" style="white-space: pre-line;">
                        {{ item.suggestedAnswer }}
                      </p>
                    </div>
                  }
                </div>
              }
            </div>
          }
        </section>
      </div>
    }
  `,
})
export class InterviewResultPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly interviewService = inject(InterviewService);

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly result = signal<InterviewResult | null>(null);

  private interviewId = '';

  ngOnInit(): void {
    this.interviewId = this.route.snapshot.paramMap.get('id') ?? '';
    const navState = this.router.getCurrentNavigation()?.extras.state as
      | { result?: InterviewResult }
      | undefined;
    const historyState =
      typeof history !== 'undefined'
        ? (history.state as { result?: InterviewResult } | undefined)
        : undefined;
    const passedResult = navState?.result ?? historyState?.result;

    if (passedResult && String(passedResult.id || passedResult.sessionId) === String(this.interviewId)) {
      this.result.set(passedResult);
      this.loading.set(false);
      return;
    }

    if (!this.interviewId) {
      this.errorMessage.set('Invalid interview identifier.');
      this.loading.set(false);
      return;
    }

    this.loadResult();
  }

  protected loadResult(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.interviewService.getResult(this.interviewId).subscribe({
      next: (data) => {
        this.result.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(parseApiError(err).message);
        this.loading.set(false);
      },
    });
  }

  protected scorePercentage(score: number, maxScore?: number): number {
    const max = maxScore && maxScore > 0 ? maxScore : 100;
    return Math.round((score / max) * 100);
  }

  protected formatDate(value: string): string {
    const d = new Date(value);
    if (Number.isNaN(d.getTime())) return value;
    return d.toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  }
}
