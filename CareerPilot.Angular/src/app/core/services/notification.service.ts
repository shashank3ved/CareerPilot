import { Injectable, signal } from '@angular/core';

export type ToastVariant = 'success' | 'error' | 'info' | 'warning';

export interface ToastMessage {
  id: number;
  variant: ToastVariant;
  title?: string;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private nextId = 1;
  private readonly _toasts = signal<ToastMessage[]>([]);
  private readonly _history = signal<ToastMessage[]>([]);

  readonly toasts = this._toasts.asReadonly();
  readonly history = this._history.asReadonly();

  show(message: string, variant: ToastVariant = 'info', title?: string, durationMs = 3200): void {
    const id = this.nextId++;
    const entry: ToastMessage = { id, variant, title, message };

    this._toasts.update((items) => [...items.slice(-1), entry]);
    this._history.update((items) => [entry, ...items].slice(0, 10));

    if (durationMs > 0) {
      setTimeout(() => this.dismiss(id), durationMs);
    }
  }

  success(message: string, title = 'Success'): void {
    this.show(message, 'success', title);
  }

  error(message: string, title = 'Error'): void {
    this.show(message, 'error', title, 5000);
  }

  info(message: string, title?: string): void {
    this.show(message, 'info', title);
  }

  warning(message: string, title = 'Notice'): void {
    this.show(message, 'warning', title, 4500);
  }

  dismiss(id: number): void {
    this._toasts.update((items) => items.filter((t) => t.id !== id));
  }

  clearHistory(): void {
    this._history.set([]);
  }
}
