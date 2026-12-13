import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { InterviewService } from '../../../core/services/interview.service';
import { parseApiError } from '../../../core/utils/api-error.util';
import { InterviewDifficulty, InterviewHistoryItem } from '../../../shared/models';
import { LoadingSkeleton } from '../../../shared/components/loading-skeleton/loading-skeleton';
import { ErrorState } from '../../../shared/components/error-state/error-state';
import { EmptyState } from '../../../shared/components/empty-state/empty-state';

@Component({
  selector: 'app-interview-history',
  imports: [RouterLink, LoadingSkeleton, ErrorState, EmptyState],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
      <div>
        <h1 class="h3 fw-bold mb-1">Interview History</h1>
        <p class="text-secondary mb-0">
          Review past mock interview sessions, track score progression, and revisit detailed feedback.
        </p>
      </div>
      <a routerLink="/interview" class="btn-cp-primary text-decoration-none">
        <i class="bi bi-mic" aria-hidden="true"></i>
        <span>New Mock Interview</span>
      </a>
    </div>

    @if (loading()) {
      <app-loading-skeleton variant="table" [count]="5" />
    } @else if (errorMessage()) {
      <app-error-state
        title="Unable to load interview history"
        [message]="errorMessage()!"
        (retry)="loadHistory()"
      />
    } @else if (history().length === 0) {
      <app-empty-state
        icon="bi-clock-history"
        title="No mock interviews completed yet"
        description="Start a practice session to get structured AI evaluation and track your improvement over time."
        actionLabel="Start First Interview"
        actionIcon="bi-play-fill"
        (action)="goToInterview()"
      />
    } @else {
      <div class="cp-card overflow-hidden">
        <div class="p-3 p-md-4 border-bottom d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
          <div style="max-width: 320px; width: 100%;">
            <label for="history-search" class="visually-hidden">Search by topic</label>
            <input
              id="history-search"
              type="search"
              class="form-control"
              placeholder="Search interview topics…"
              [value]="searchQuery()"
              (input)="onSearch($event)"
            />
          </div>

          <div class="cp-segmented" role="group" aria-label="Filter by difficulty">
            <button
              type="button"
              class="cp-segmented-btn"
              [class.is-active]="difficultyFilter() === 'ALL'"
              (click)="difficultyFilter.set('ALL')"
            >
              All
            </button>
            @for (level of difficulties; track level) {
              <button
                type="button"
                class="cp-segmented-btn"
                [class.is-active]="difficultyFilter() === level"
                (click)="difficultyFilter.set(level)"
              >
                {{ level }}
              </button>
            }
          </div>
        </div>

        @if (filteredHistory().length === 0) {
          <div class="p-5 text-center text-secondary small">
            No interview sessions match your filter.
          </div>
        } @else {
          <div class="table-responsive">
            <table class="cp-table">
              <thead>
                <tr>
                  <th scope="col">Topic</th>
                  <th scope="col">Difficulty</th>
                  <th scope="col">Date</th>
                  <th scope="col" class="text-end">Score</th>
                  <th scope="col" class="text-end">Action</th>
                </tr>
              </thead>
              <tbody>
                @for (item of filteredHistory(); track item.id) {
                  <tr>
                    <td class="fw-medium">{{ item.topic }}</td>
                    <td class="text-secondary">{{ item.difficulty }}</td>
                    <td class="text-secondary cp-mono">{{ formatDate(item.completedAt) }}</td>
                    <td class="text-end fw-semibold cp-mono" [style.color]="scoreColor(item.overallScore)">
                      {{ item.overallScore*10 }}%
                    </td>
                    <td class="text-end">
                      <a
                        [routerLink]="['/interview/result', item.id]"
                        class="btn-cp-secondary btn-sm text-decoration-none"
                      >
                        View Result
                      </a>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>
    }
  `,
})
export class InterviewHistory implements OnInit {
  private readonly interviewService = inject(InterviewService);
  private readonly router = inject(Router);

  protected readonly difficulties: InterviewDifficulty[] = ['Easy', 'Medium', 'Hard'];

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly history = signal<InterviewHistoryItem[]>([]);
  protected readonly searchQuery = signal('');
  protected readonly difficultyFilter = signal<'ALL' | InterviewDifficulty>('ALL');

  protected readonly filteredHistory = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const diff = this.difficultyFilter();

    return this.history().filter((item) => {
      if (diff !== 'ALL' && item.difficulty !== diff) return false;
      if (q && !item.topic.toLowerCase().includes(q)) return false;
      return true;
    });
  });

  ngOnInit(): void {
    this.loadHistory();
  }

  protected loadHistory(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.interviewService.getHistory().subscribe({
      next: (list) => {
        this.history.set(list);
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(parseApiError(err).message);
        this.loading.set(false);
      },
    });
  }

  protected onSearch(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  protected goToInterview(): void {
    void this.router.navigate(['/interview']);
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

  protected scoreColor(score: number): string {
    if (score >= 75) return 'var(--cp-success)';
    if (score >= 50) return 'var(--cp-indigo)';
    return 'var(--cp-warning)';
  }
}
