import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { switchMap, of, map } from 'rxjs';
import { InterviewService } from '../../../core/services/interview.service';
import { NotificationService } from '../../../core/services/notification.service';
import { parseApiError } from '../../../core/utils/api-error.util';
import {
  InterviewDifficulty,
  InterviewSession,
  InterviewTopic,
} from '../../../shared/models';
import { LoadingSkeleton } from '../../../shared/components/loading-skeleton/loading-skeleton';
import { ErrorState } from '../../../shared/components/error-state/error-state';
import { ProgressBar } from '../../../shared/components/progress-bar/progress-bar';

@Component({
  selector: 'app-interview-workspace',
  imports: [ReactiveFormsModule, RouterLink, LoadingSkeleton, ErrorState, ProgressBar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
      <div>
        <h1 class="h3 fw-bold mb-1">Mock Interview</h1>
        <p class="text-secondary mb-0">
          Select a topic and difficulty level, answer one question at a time, and receive backend AI evaluation.
        </p>
      </div>
      <a routerLink="/interview/history" class="btn-cp-secondary text-decoration-none">
        <i class="bi bi-clock-history" aria-hidden="true"></i>
        <span>Interview History</span>
      </a>
    </div>

    @if (!activeSession()) {
      <!-- Setup Screen -->
      @if (loadingTopics()) {
        <app-loading-skeleton variant="detail" />
      } @else if (topicsError()) {
        <app-error-state
          title="Unable to load interview topics"
          [message]="topicsError()!"
          (retry)="loadTopics()"
        />
      } @else {
        <div class="cp-card p-4 p-md-5" style="max-width: 680px;">
          <h2 class="h5 fw-semibold mb-1">Configure Your Session</h2>
          <p class="small text-secondary mb-4">
            Questions and final scoring are powered by the CareerPilot interview API.
          </p>

          @if (startError()) {
            <div
              class="alert small py-2 px-3 mb-4"
              style="background-color: var(--cp-danger-soft); border: 1px solid #fecaca; color: var(--cp-danger); border-radius: 8px;"
              role="alert"
            >
              {{ startError() }}
            </div>
          }

          <form [formGroup]="setupForm" (ngSubmit)="onStartInterview()" novalidate>
            <div class="mb-4">
              <label for="interview-topic" class="form-label">Interview Topic</label>
              <select
                id="interview-topic"
                class="form-select"
                formControlName="topicId"
                [class.is-invalid]="isTopicInvalid()"
              >
                <option value="">Select a topic…</option>
                @for (topic of topics(); track topic.id) {
                  <option [value]="topic.id">
                    {{ topic.name }}@if (topic.category) { — {{ topic.category }}}
                  </option>
                }
              </select>
              @if (isTopicInvalid()) {
                <div class="invalid-feedback">Please choose an interview topic.</div>
              }
              @if (topics().length === 0) {
                <div class="form-text">No interview topics are currently available from the server.</div>
              }
            </div>

            <div class="mb-4">
              <div class="form-label">Difficulty Level</div>
              <div class="cp-segmented" role="radiogroup" aria-label="Difficulty level">
                @for (level of difficulties; track level) {
                  <button
                    type="button"
                    role="radio"
                    class="cp-segmented-btn px-4"
                    [attr.aria-checked]="setupForm.controls.difficulty.value === level"
                    [class.is-active]="setupForm.controls.difficulty.value === level"
                    (click)="setupForm.controls.difficulty.setValue(level)"
                  >
                    {{ level }}
                  </button>
                }
              </div>
            </div>

            <button
              type="submit"
              class="btn-cp-primary"
              [disabled]="starting() || topics().length === 0"
            >
              @if (starting()) {
                <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                <span>Starting Session…</span>
              } @else {
                <i class="bi bi-play-fill" aria-hidden="true"></i>
                <span>Start Interview</span>
              }
            </button>
          </form>
        </div>
      }
    } @else {
      <!-- Active Question Flow -->
      @let session = activeSession()!;
      @let question = currentQuestion();

      <div class="cp-card p-4 p-md-5">
        <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2 pb-3 mb-4 border-bottom">
          <div>
            <div class="cp-meta mb-1">
              <span class="fw-semibold text-dark">{{ session.topic }}</span>
              <span aria-hidden="true">&middot;</span>
              <span>{{ session.difficulty }}</span>
            </div>
            <div class="small text-secondary cp-mono">
              Question {{ currentIndex() + 1 }} of {{ session.questions.length }}
            </div>
          </div>

          <div style="width: 180px;">
            <app-progress-bar
              [value]="sessionProgress()"
              [showPercentage]="true"
              tone="indigo"
              [height]="7"
            />
          </div>
        </div>

        @if (question) {
          <div class="mb-4">
            <h2 class="h5 fw-semibold mb-2">{{ question.questionText }}</h2>
            @if (question.hint) {
              <p class="small text-secondary mb-0">Hint: {{ question.hint }}</p>
            }
          </div>

          @if (submitError()) {
            <div
              class="alert small py-2 px-3 mb-3"
              style="background-color: var(--cp-danger-soft); border: 1px solid #fecaca; color: var(--cp-danger); border-radius: 8px;"
              role="alert"
            >
              {{ submitError() }}
            </div>
          }

          <form [formGroup]="answerForm" novalidate>
            <div class="mb-4">
              <label for="interview-answer" class="form-label">Your Answer</label>
              <textarea
                id="interview-answer"
                [readonly]="submittedQuestionIds().includes(currentQuestion()?.id ?? '')"
                rows="7"
                class="form-control"
                formControlName="answerText"
                placeholder="Write a clear, structured response covering your reasoning and examples…"
                [class.is-invalid]="isAnswerInvalid()"
              ></textarea>
              @if (isAnswerInvalid()) {
                <div class="invalid-feedback">
                  Please provide an answer (at least 10 characters) before continuing.
                </div>
              }
            </div>

            <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-3 border-top">
              <button
                type="button"
                class="btn-cp-secondary"
                [disabled]="currentIndex() === 0 || submittingAnswer() || completing()"
                (click)="goPrevious()"
              >
                <i class="bi bi-arrow-left" aria-hidden="true"></i>
                <span>Previous</span>
              </button>

              <div class="d-flex flex-wrap gap-2">
                @if (!isLastQuestion()) {
                  @if (submittedQuestionIds().includes(question.id)) {
                      <button
                        type="button"
                        class="btn-cp-primary"
                        [disabled]="submittingAnswer() || completing()"
                        (click)="goNext()"
                      >
                        <span>Next Question</span>
                        <i class="bi bi-arrow-right" aria-hidden="true"></i>
                      </button>
                    } @else {
                      <button
                        type="button"
                        class="btn-cp-primary"
                        [disabled]="submittingAnswer()"
                        (click)="submitAndNext()"
                      >
                        @if (submittingAnswer()) {
                          <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                          <span>Submitting…</span>
                        } @else {
                          <span>Submit &amp; Next Question</span>
                          <i class="bi bi-arrow-right" aria-hidden="true"></i>
                        }
                      </button>
                    }
                  } @else {
                    <button
                      type="button"
                      class="btn-cp-accent"
                      [disabled]="submittingAnswer() || completing()"
                      (click)="submitAndComplete()"
                    >
                      @if (submittingAnswer() || completing()) {
                        <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        <span>Evaluating Interview…</span>
                      } @else {
                        <i class="bi bi-check2-circle" aria-hidden="true"></i>
                        @if (submittedQuestionIds().includes(question.id)) {
                          <span>Complete Interview</span>
                        } @else {
                          <span>Submit &amp; Complete</span>
                        }
                      }
                    </button>
                  }
              </div>
            </div>
          </form>
        } @else {
          <p class="text-secondary mb-3">No questions were returned for this interview session.</p>
          <button type="button" class="btn-cp-secondary" (click)="resetSession()">
            Back to Setup
          </button>
        }
      </div>
    }
  `,
})
export class InterviewWorkspace implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly interviewService = inject(InterviewService);
  private readonly notificationService = inject(NotificationService);
  private readonly router = inject(Router);

  protected readonly difficulties: InterviewDifficulty[] = ['Easy', 'Medium', 'Hard'];

  protected readonly loadingTopics = signal(true);
  protected readonly topicsError = signal<string | null>(null);
  protected readonly topics = signal<InterviewTopic[]>([]);

  protected readonly starting = signal(false);
  protected readonly startError = signal<string | null>(null);
  protected readonly activeSession = signal<InterviewSession | null>(null);
  protected readonly currentIndex = signal(0);
  protected readonly savedAnswers = signal<Record<string, string>>({});
  protected readonly submittedQuestionIds = signal<string[]>([]);

  protected readonly submittingAnswer = signal(false);
  protected readonly completing = signal(false);
  protected readonly submitError = signal<string | null>(null);

  protected readonly setupForm = this.fb.nonNullable.group({
    topicId: ['', [Validators.required]],
    difficulty: ['Medium' as InterviewDifficulty, [Validators.required]],
  });

  protected readonly answerForm = this.fb.nonNullable.group({
    answerText: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected readonly currentQuestion = computed(() => {
    const session = this.activeSession();
    if (!session || session.questions.length === 0) return null;
    return session.questions[this.currentIndex()] ?? null;
  });

  protected readonly isLastQuestion = computed(() => {
    const session = this.activeSession();
    if (!session) return false;
    return this.currentIndex() >= session.questions.length - 1;
  });

  protected readonly sessionProgress = computed(() => {
    const session = this.activeSession();
    if (!session || session.questions.length === 0) return 0;
    return Math.round(((this.currentIndex() + 1) / session.questions.length) * 100);
  });

  ngOnInit(): void {
    this.loadTopics();
  }

  protected loadTopics(): void {
    this.loadingTopics.set(true);
    this.topicsError.set(null);

    this.interviewService.getTopics().subscribe({
      next: (list) => {
        this.topics.set(list);
        this.loadingTopics.set(false);
      },
      error: (err) => {
        this.topicsError.set(parseApiError(err).message);
        this.loadingTopics.set(false);
      },
    });
  }

  protected isTopicInvalid(): boolean {
    const ctrl = this.setupForm.controls.topicId;
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  protected isAnswerInvalid(): boolean {
    const ctrl = this.answerForm.controls.answerText;
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  protected onStartInterview(): void {
    this.startError.set(null);
    if (this.setupForm.invalid) {
      this.setupForm.markAllAsTouched();
      return;
    }

    const { topicId, difficulty } = this.setupForm.getRawValue();
    const chosen = this.topics().find((t) => String(t.id) === String(topicId));
    const topicName = chosen?.name ?? topicId;

    this.starting.set(true);

    this.interviewService
      .startInterview({ topicId, topic: topicName, difficulty })
      .pipe(
        switchMap((session) => {
          if (session.questions && session.questions.length > 0) {
            return of(session);
          }
          return this.interviewService
            .getQuestions(topicName, difficulty)
            .pipe(map((questions) => ({ ...session, questions })));
        }),
      )
      .subscribe({
        next: (session) => {
          this.starting.set(false);
          this.activeSession.set(session);
          this.currentIndex.set(0);
          this.savedAnswers.set({});
          this.submittedQuestionIds.set([]);
          this.answerForm.reset({ answerText: '' });
          this.notificationService.info(`Mock interview started: ${session.topic}.`);
        },
        error: (err) => {
          this.starting.set(false);
          this.startError.set(parseApiError(err).message);
        },
      });
  }

  protected goPrevious(): void {
    const session = this.activeSession();
    const question = this.currentQuestion();
    if (!session || this.currentIndex() === 0) return;

    if (question && !this.submittedQuestionIds().includes(question.id)) {
      this.cacheCurrentDraft(question.id);
    }

    

    const prevIndex = this.currentIndex() - 1;
    this.currentIndex.set(prevIndex);
    const prevQuestion = session.questions[prevIndex];
    this.answerForm.reset({
      answerText: this.savedAnswers()[prevQuestion.id] ?? '',
    });
    this.submitError.set(null);
  }

  protected goNext(): void {
    const session = this.activeSession();
    if (!session) return;

    const nextIdx = this.currentIndex() + 1;

    if (nextIdx >= session.questions.length) return;

    this.currentIndex.set(nextIdx);

    const nextQuestion = session.questions[nextIdx];

    this.answerForm.reset({
      answerText: this.savedAnswers()[nextQuestion.id] ?? '',
    });

    this.submitError.set(null);
  }

  protected submitAndNext(): void {
    const session = this.activeSession();
    const question = this.currentQuestion();
    if (!session || !question) return;

    this.submitError.set(null);

    // Already submitted: directly move to next question.
    if (this.submittedQuestionIds().includes(question.id)) {
      this.goNext();
      return;
    }

    if (this.answerForm.invalid) {
      this.answerForm.markAllAsTouched();
      return;
    }

    const answerText = this.answerForm.controls.answerText.value.trim();
    this.submittingAnswer.set(true);

    this.interviewService
      .submitAnswer(session.id, { questionId: question.id, answerText })
      .subscribe({
        next: () => {
          this.savedAnswers.update((answers) => ({
            ...answers,
            [question.id]: answerText,
          }));

          this.submittedQuestionIds.update((ids) => [...ids, question.id]);

          this.submittingAnswer.set(false);
          this.goNext();
        },
        error: (err) => {
          this.submittingAnswer.set(false);
          this.submitError.set(parseApiError(err).message);
        },
      });
  }


  protected submitAndComplete(): void {
    const session = this.activeSession();
    const question = this.currentQuestion();

    if (!session || !question) return;

    this.submitError.set(null);

    const alreadySubmitted =
      this.submittedQuestionIds().includes(question.id);

    if (!alreadySubmitted && this.answerForm.invalid) {
      this.answerForm.markAllAsTouched();
      return;
    }

    this.submittingAnswer.set(!alreadySubmitted);
    this.completing.set(true);

    const completeInterview$ = alreadySubmitted
      ? this.interviewService.completeInterview(session.id)
      : this.interviewService
          .submitAnswer(session.id, {
            questionId: question.id,
            answerText: this.answerForm.controls.answerText.value.trim(),
          })
          .pipe(
            switchMap(() =>
              this.interviewService.completeInterview(session.id)
            )
          );

    completeInterview$.subscribe({
      next: (result) => {
        this.submittingAnswer.set(false);
        this.completing.set(false);

        this.notificationService.success(
          'Interview completed. Viewing your evaluation.'
        );

        void this.router.navigate(
          ['/interview/result', result.id || session.id],
          { state: { result } }
        );
      },
      error: (err) => {
        this.submittingAnswer.set(false);
        this.completing.set(false);
        this.submitError.set(parseApiError(err).message);
      },
    });
  }


  protected resetSession(): void {
    this.activeSession.set(null);
    this.currentIndex.set(0);
    this.savedAnswers.set({});
    this.submitError.set(null);
  }

  private cacheCurrentDraft(questionId: string): void {
    const draft = this.answerForm.controls.answerText.value;
    if (draft) {
      this.savedAnswers.update((m) => ({ ...m, [questionId]: draft }));
    }
  }
}
