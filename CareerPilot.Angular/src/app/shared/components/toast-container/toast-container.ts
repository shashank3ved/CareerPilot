import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NotificationService, ToastVariant } from '../../../core/services/notification.service';

@Component({
  selector: 'app-toast-container',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="position-fixed bottom-0 end-0 p-3 d-flex flex-column gap-2"
      style="z-index: 1090; max-width: 330px; width: calc(100% - 1rem); pointer-events: none;"
      aria-live="polite"
      aria-atomic="false"
    >
      @for (toast of notificationService.toasts(); track toast.id) {
        <div
          class="cp-card p-3 d-flex align-items-start gap-3 shadow-sm"
          style="pointer-events: auto;"
          [attr.role]="toast.variant === 'error' ? 'alert' : 'status'"
        >
          <i
            class="bi {{ iconFor(toast.variant) }} fs-5 flex-shrink-0 mt-1"
            [style.color]="colorFor(toast.variant)"
            aria-hidden="true"
          ></i>
          <div class="flex-grow-1 min-w-0">
            @if (toast.title) {
              <div class="fw-semibold small mb-1">{{ toast.title }}</div>
            }
            <div class="small text-secondary">{{ toast.message }}</div>
          </div>
          <button
            type="button"
            class="btn btn-sm p-1 text-secondary border-0 bg-transparent"
            (click)="notificationService.dismiss(toast.id)"
            aria-label="Dismiss notification"
          >
            <i class="bi bi-x-lg" aria-hidden="true"></i>
          </button>
        </div>
      }
    </div>
  `,
})
export class ToastContainer {
  protected readonly notificationService = inject(NotificationService);

  protected iconFor(variant: ToastVariant): string {
    switch (variant) {
      case 'success':
        return 'bi-check-circle-fill';
      case 'error':
        return 'bi-exclamation-circle-fill';
      case 'warning':
        return 'bi-exclamation-triangle-fill';
      default:
        return 'bi-info-circle-fill';
    }
  }

  protected colorFor(variant: ToastVariant): string {
    switch (variant) {
      case 'success':
        return 'var(--cp-success)';
      case 'error':
        return 'var(--cp-danger)';
      case 'warning':
        return 'var(--cp-warning)';
      default:
        return 'var(--cp-indigo)';
    }
  }
}
