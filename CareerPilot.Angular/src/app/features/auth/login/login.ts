import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { parseApiError } from '../../../core/utils/api-error.util';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cp-card p-4 p-sm-5">
      <div class="mb-4">
        <h2 class="h4 fw-bold mb-1">Sign in to CareerPilot</h2>
        <p class="small text-secondary mb-0">
          Enter your student account credentials to access your dashboard.
        </p>
      </div>

      @if (errorMessage()) {
        <div
          class="alert d-flex align-items-start gap-2 small py-2 px-3 mb-4"
          style="background-color: var(--cp-danger-soft); border: 1px solid #fecaca; color: var(--cp-danger); border-radius: 8px;"
          role="alert"
        >
          <i class="bi bi-exclamation-circle mt-1 flex-shrink-0" aria-hidden="true"></i>
          <span>{{ errorMessage() }}</span>
        </div>
      }

      <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
        <div class="mb-3">
          <label for="login-email" class="form-label">Email address</label>
          <input
            id="login-email"
            type="email"
            class="form-control"
            formControlName="email"
            autocomplete="email"
            placeholder="student@university.edu"
            [class.is-invalid]="isInvalid('email')"
          />
          @if (isInvalid('email')) {
            <div class="invalid-feedback">
              @if (form.controls.email.hasError('required')) {
                Email address is required.
              } @else if (form.controls.email.hasError('email')) {
                Enter a valid email address.
              }
            </div>
          }
        </div>

        <div class="mb-4">
          <div class="d-flex justify-content-between align-items-center mb-1">
            <label for="login-password" class="form-label mb-0">Password</label>
          </div>
          <div class="input-group">
            <input
              id="login-password"
              [type]="showPassword() ? 'text' : 'password'"
              class="form-control"
              formControlName="password"
              autocomplete="current-password"
              placeholder="Enter your password"
              [class.is-invalid]="isInvalid('password')"
            />
            <button
              type="button"
              class="btn btn-outline-secondary"
              style="border-color: var(--cp-border-strong);"
              [attr.aria-label]="showPassword() ? 'Hide password' : 'Show password'"
              (click)="showPassword.set(!showPassword())"
            >
              <i
                class="bi"
                [class.bi-eye]="!showPassword()"
                [class.bi-eye-slash]="showPassword()"
                aria-hidden="true"
              ></i>
            </button>
            @if (isInvalid('password')) {
              <div class="invalid-feedback">
                @if (form.controls.password.hasError('required')) {
                  Password is required.
                } @else if (form.controls.password.hasError('minlength')) {
                  Password must be at least 6 characters.
                }
              </div>
            }
          </div>
        </div>

        <button
          type="submit"
          class="btn-cp-primary w-100 py-2"
          [disabled]="submitting()"
        >
          @if (submitting()) {
            <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            <span>Signing in…</span>
          } @else {
            <span>Sign In</span>
            <i class="bi bi-arrow-right" aria-hidden="true"></i>
          }
        </button>
      </form>

      <div class="mt-4 pt-3 border-top text-center small text-secondary">
        New to CareerPilot?
        <a routerLink="/register" class="fw-semibold text-decoration-none ms-1">
          Create a student account
        </a>
      </div>
    </div>
  `,
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly notificationService = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  protected readonly submitting = signal(false);
  protected readonly showPassword = signal(false);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });


  protected isInvalid(controlName: 'email' | 'password'): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  protected onSubmit(): void {
    this.errorMessage.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    const { email, password } = this.form.getRawValue();

    this.authService.login({ email: email.trim(), password }).subscribe({
      next: (user) => {
        this.submitting.set(false);
        this.notificationService.success(`Welcome back, ${user.fullName || 'Student'}.`);
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
        const safeTarget =
          returnUrl && returnUrl.startsWith('/') && !returnUrl.startsWith('//')
            ? returnUrl
            : '/dashboard';
        void this.router.navigateByUrl(safeTarget);
      },
      error: (err) => {
        this.submitting.set(false);
        const parsed = parseApiError(err);
        this.errorMessage.set(parsed.message);
      },
    });
  }
}
