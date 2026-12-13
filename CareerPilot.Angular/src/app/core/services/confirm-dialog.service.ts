import { Injectable, signal } from '@angular/core';

export interface ConfirmDialogOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
}

interface ActiveConfirmDialog extends ConfirmDialogOptions {
  resolve: (confirmed: boolean) => void;
}

@Injectable({ providedIn: 'root' })
export class ConfirmDialogService {
  private readonly _activeDialog = signal<ActiveConfirmDialog | null>(null);

  readonly activeDialog = this._activeDialog.asReadonly();

  confirm(options: ConfirmDialogOptions): Promise<boolean> {
    // Close any previous pending confirmation safely
    const current = this._activeDialog();
    if (current) {
      current.resolve(false);
    }

    return new Promise<boolean>((resolve) => {
      this._activeDialog.set({
        confirmLabel: 'Confirm',
        cancelLabel: 'Cancel',
        destructive: false,
        ...options,
        resolve,
      });
    });
  }

  accept(): void {
    const dialog = this._activeDialog();
    this._activeDialog.set(null);
    dialog?.resolve(true);
  }

  cancel(): void {
    const dialog = this._activeDialog();
    this._activeDialog.set(null);
    dialog?.resolve(false);
  }
}
