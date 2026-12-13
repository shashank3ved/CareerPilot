import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div>
      @if (label() || showPercentage()) {
        <div class="d-flex align-items-center justify-content-between mb-1">
          @if (label()) {
            <span class="small fw-medium text-secondary">{{ label() }}</span>
          }
          @if (showPercentage()) {
            <span class="small fw-semibold cp-mono" [style.color]="barColor()">
              {{ clampedValue() }}%
            </span>
          }
        </div>
      }
      <div
        class="progress"
        [style.height.px]="height()"
        style="background-color: var(--cp-surface-subtle); border-radius: 999px; overflow: hidden;"
        role="progressbar"
        [attr.aria-valuenow]="clampedValue()"
        aria-valuemin="0"
        aria-valuemax="100"
        [attr.aria-label]="label() || 'Progress'"
      >
        <div
          class="progress-bar"
          [style.width.%]="clampedValue()"
          [style.background-color]="barColor()"
          style="transition: width 200ms ease;"
        ></div>
      </div>
    </div>
  `,
})
export class ProgressBar {
  readonly value = input<number>(0);
  readonly label = input<string>('');
  readonly showPercentage = input<boolean>(true);
  readonly height = input<number>(8);
  readonly tone = input<'auto' | 'indigo' | 'success' | 'warning' | 'danger'>('auto');

  readonly clampedValue = computed(() => {
    const num = Number(this.value() ?? 0);
    if (Number.isNaN(num)) return 0;
    return Math.min(100, Math.max(0, Math.round(num)));
  });

  readonly barColor = computed(() => {
    const mode = this.tone();
    if (mode === 'indigo') return 'var(--cp-indigo)';
    if (mode === 'success') return 'var(--cp-success)';
    if (mode === 'warning') return 'var(--cp-warning)';
    if (mode === 'danger') return 'var(--cp-danger)';

    const v = this.clampedValue();
    if (v >= 75) return 'var(--cp-success)';
    if (v >= 50) return 'var(--cp-indigo)';
    if (v >= 30) return 'var(--cp-warning)';
    return 'var(--cp-danger)';
  });
}
