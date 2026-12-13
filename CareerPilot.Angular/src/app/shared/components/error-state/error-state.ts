import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-error-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cp-card p-4 p-md-5 text-center" role="alert">
      <div
        class="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
        style="width: 44px; height: 44px; background-color: var(--cp-danger-soft); color: var(--cp-danger);"
      >
        <i class="bi bi-exclamation-triangle fs-5" aria-hidden="true"></i>
      </div>
      <h2 class="h5 fw-semibold mb-2">{{ title() }}</h2>
      <p class="text-secondary mx-auto mb-4" style="max-width: 48ch;">
        {{ message() }}
      </p>
      @if (showRetry()) {
        <button type="button" class="btn-cp-secondary" (click)="retry.emit()">
          <i class="bi bi-arrow-clockwise" aria-hidden="true"></i>
          <span>{{ retryLabel() }}</span>
        </button>
      }
    </div>
  `,
})
export class ErrorState {
  readonly title = input<string>('Unable to load data');
  readonly message = input<string>('An error occurred while contacting the server.');
  readonly showRetry = input<boolean>(true);
  readonly retryLabel = input<string>('Try Again');

  readonly retry = output<void>();
}
