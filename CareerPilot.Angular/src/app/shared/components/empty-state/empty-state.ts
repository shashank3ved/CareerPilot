import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cp-card p-4 p-md-5 text-center">
      <div
        class="d-inline-flex align-items-center justify-content-center rounded-3 mb-3"
        style="width: 44px; height: 44px; background-color: var(--cp-surface-subtle); color: var(--cp-ink-secondary);"
      >
        <i class="bi {{ icon() }} fs-5" aria-hidden="true"></i>
      </div>
      <h2 class="h5 fw-semibold mb-2">{{ title() }}</h2>
      <p class="text-secondary mx-auto mb-0" style="max-width: 46ch;">
        {{ description() }}
      </p>
      @if (actionLabel()) {
        <div class="mt-4">
          <button type="button" class="btn-cp-primary" (click)="action.emit()">
            @if (actionIcon()) {
              <i class="bi {{ actionIcon() }}" aria-hidden="true"></i>
            }
            <span>{{ actionLabel() }}</span>
          </button>
        </div>
      }
    </div>
  `,
})
export class EmptyState {
  readonly icon = input<string>('bi-inbox');
  readonly title = input<string>('Nothing here yet');
  readonly description = input<string>('Data will appear here once available.');
  readonly actionLabel = input<string>('');
  readonly actionIcon = input<string>('');

  readonly action = output<void>();
}
