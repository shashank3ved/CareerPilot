import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ConfirmDialogService } from '../../../core/services/confirm-dialog.service';

@Component({
  selector: 'app-confirm-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    @if (dialogService.activeDialog(); as dialog) {
      <div
        class="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center p-3"
        style="z-index: 1080; background-color: rgba(15, 23, 42, 0.45);"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cp-confirm-dialog-title"
      >
        <div class="cp-card p-4 shadow" style="max-width: 440px; width: 100%;">
          <div class="d-flex align-items-start gap-3 mb-3">
            <div
              class="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
              style="width: 40px; height: 40px;"
              [style.background-color]="
                dialog.destructive ? 'var(--cp-danger-soft)' : 'var(--cp-indigo-soft)'
              "
              [style.color]="dialog.destructive ? 'var(--cp-danger)' : 'var(--cp-indigo)'"
            >
              <i
                class="bi"
                [class.bi-trash3]="dialog.destructive"
                [class.bi-question-circle]="!dialog.destructive"
                aria-hidden="true"
              ></i>
            </div>
            <div>
              <h2 id="cp-confirm-dialog-title" class="h6 fw-semibold mb-1">{{ dialog.title }}</h2>
              <p class="small text-secondary mb-0">{{ dialog.message }}</p>
            </div>
          </div>

          <div class="d-flex justify-content-end gap-2 mt-4">
            <button type="button" class="btn-cp-secondary" (click)="dialogService.cancel()">
              {{ dialog.cancelLabel }}
            </button>
            <button
              type="button"
              [class]="dialog.destructive ? 'btn-cp-danger' : 'btn-cp-primary'"
              (click)="dialogService.accept()"
            >
              {{ dialog.confirmLabel }}
            </button>
          </div>
        </div>
      </div>
    }
  `,
})
export class ConfirmDialog {
  protected readonly dialogService = inject(ConfirmDialogService);

  protected onEscape(): void {
    if (this.dialogService.activeDialog()) {
      this.dialogService.cancel();
    }
  }
}
