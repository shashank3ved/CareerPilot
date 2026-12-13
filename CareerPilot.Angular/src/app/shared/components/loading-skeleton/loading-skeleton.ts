import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type SkeletonVariant = 'cards' | 'list' | 'table' | 'detail';

@Component({
  selector: 'app-loading-skeleton',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div role="status" aria-live="polite" aria-label="Loading content">
      @switch (variant()) {
        @case ('cards') {
          <div class="row g-3">
            @for (item of items(); track item) {
              <div class="col-12 col-sm-6 col-xl-3">
                <div class="cp-card p-4">
                  <div class="cp-skeleton mb-3" style="height: 14px; width: 48%"></div>
                  <div class="cp-skeleton mb-2" style="height: 28px; width: 65%"></div>
                  <div class="cp-skeleton" style="height: 12px; width: 80%"></div>
                </div>
              </div>
            }
          </div>
        }
        @case ('table') {
          <div class="cp-card p-4">
            <div class="cp-skeleton mb-4" style="height: 18px; width: 30%"></div>
            <div class="d-flex flex-column gap-3">
              @for (item of items(); track item) {
                <div class="d-flex align-items-center justify-content-between gap-3 py-1">
                  <div class="cp-skeleton" style="height: 16px; width: 28%"></div>
                  <div class="cp-skeleton" style="height: 16px; width: 20%"></div>
                  <div class="cp-skeleton" style="height: 16px; width: 16%"></div>
                  <div class="cp-skeleton" style="height: 28px; width: 84px"></div>
                </div>
              }
            </div>
          </div>
        }
        @case ('detail') {
          <div class="cp-card p-4 p-md-5">
            <div class="cp-skeleton mb-3" style="height: 28px; width: 45%"></div>
            <div class="cp-skeleton mb-4" style="height: 16px; width: 32%"></div>
            <div class="cp-skeleton mb-2" style="height: 14px; width: 100%"></div>
            <div class="cp-skeleton mb-2" style="height: 14px; width: 92%"></div>
            <div class="cp-skeleton mb-4" style="height: 14px; width: 76%"></div>
            <div class="d-flex gap-2">
              <div class="cp-skeleton" style="height: 36px; width: 130px"></div>
              <div class="cp-skeleton" style="height: 36px; width: 110px"></div>
            </div>
          </div>
        }
        @default {
          <div class="d-flex flex-column gap-3">
            @for (item of items(); track item) {
              <div class="cp-card p-4">
                <div class="d-flex justify-content-between align-items-start gap-3">
                  <div class="flex-grow-1">
                    <div class="cp-skeleton mb-2" style="height: 18px; width: 42%"></div>
                    <div class="cp-skeleton mb-2" style="height: 14px; width: 68%"></div>
                    <div class="cp-skeleton" style="height: 12px; width: 30%"></div>
                  </div>
                  <div class="cp-skeleton" style="height: 34px; width: 96px"></div>
                </div>
              </div>
            }
          </div>
        }
      }
      <span class="visually-hidden">Loading…</span>
    </div>
  `,
})
export class LoadingSkeleton {
  readonly variant = input<SkeletonVariant>('list');
  readonly count = input<number>(4);

  readonly items = computed(() => Array.from({ length: Math.max(1, this.count()) }, (_, i) => i));
}
