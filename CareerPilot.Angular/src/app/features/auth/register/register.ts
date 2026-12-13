import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { NotificationService } from '../../../core/services/notification.service';
import { parseApiError } from '../../../core/utils/api-error.util';
import {
  GRADUATION_YEAR_MAX,
  GRADUATION_YEAR_MIN,
  evaluatePasswordStrength,
  graduationYearValidator,
  passwordMatchValidator,
  passwordStrengthValidator,
} from '../../../core/utils/form-validators.util';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="cp-card p-4 p-sm-5">
      <div class="mb-4">
        <h2 class="h4 fw-bold mb-1">Create your student account</h2>
        <p class="small text-secondary mb-0">
          Set up your profile to start tracking skills, resumes, and interviews.
        </p>
      </div>

      @if (errorMessage()) {
        <div
          class="alert d-flex align-items-start gap-2 small py-2 px-3 mb-4"
          style="background-color: var(--cp-danger-soft); border: 1px solid #fecaca; color: var(--cp-danger); border-radius: 8px;"
          role="alert"
        >
          <i class="bi bi-exclamation-circle mt-1 flex-shrink-0" aria-hidden="true"></i>
          <div>
            <div>{{ errorMessage() }}</div>
            @if (serverFieldErrors().length > 0) {
              <ul class="mb-0 mt-1 ps-3">
                @for (item of serverFieldErrors(); track item) {
                  <li>{{ item }}</li>
                }
              </ul>
            }
          </div>
        </div>
      }

      <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
        <div class="mb-3">
          <label for="reg-fullname" class="form-label">Full name</label>
          <input
            id="reg-fullname"
            type="text"
            class="form-control"
            formControlName="fullName"
            autocomplete="name"
            placeholder="Jordan Patel"
            [class.is-invalid]="isInvalid('fullName')"
          />
          @if (isInvalid('fullName')) {
            <div class="invalid-feedback">
              @if (form.controls.fullName.hasError('required')) {
                Full name is required.
              } @else if (form.controls.fullName.hasError('minlength')) {
                Full name must be at least 2 characters.
              }
            </div>
          }
        </div>

        <div class="mb-3">
          <label for="reg-email" class="form-label">Email address</label>
          <input
            id="reg-email"
            type="email"
            class="form-control"
            formControlName="email"
            autocomplete="email"
            placeholder="jordan.patel@university.edu"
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

        <div class="row g-3 mb-3">
          <div class="col-12 col-sm-7">
            <label for="reg-college" class="form-label">College or university</label>
            <input
              id="reg-college"
              type="text"
              class="form-control"
              formControlName="collegeName"
              placeholder="State University"
              [class.is-invalid]="isInvalid('collegeName')"
            />
            @if (isInvalid('collegeName')) {
              <div class="invalid-feedback">College name is required.</div>
            }
          </div>

          <div class="col-12 col-sm-5">
            <label for="reg-grad-year" class="form-label">Graduation year</label>
            <input
              id="reg-grad-year"
              type="number"
              class="form-control cp-mono"
              formControlName="graduationYear"
              [min]="minGradYear"
              [max]="maxGradYear"
              placeholder="2027"
              [class.is-invalid]="isInvalid('graduationYear')"
            />
            @if (isInvalid('graduationYear')) {
              <div class="invalid-feedback">
                Enter a year between {{ minGradYear }} and {{ maxGradYear }}.
              </div>
            }
          </div>
        </div>

        <div class="mb-3">
          <label for="reg-password" class="form-label">Password</label>
          <div class="input-group">
            <input
              id="reg-password"
              [type]="showPassword() ? 'text' : 'password'"
              class="form-control"
              formControlName="password"
              autocomplete="new-password"
              placeholder="At least 8 chars, upper, lower & number"
              (input)="passwordPreview.set(form.controls.password.value)"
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
                } @else {
                  Use at least 8 characters with uppercase, lowercase, and a number.
                }
              </div>
            }
          </div>

          @if (passwordPreview().length > 0) {
            <div class="mt-2">
              <div class="d-flex align-items-center justify-content-between mb-1">
                <span class="text-secondary" style="font-size: 0.78rem;">Password strength</span>
                <span class="fw-medium" style="font-size: 0.78rem;" [style.color]="strengthColor()">
                  {{ passwordStrength().label }}
                </span>
              </div>
              <div class="progress" style="height: 4px; background-color: var(--cp-surface-subtle);">
                <div
                  class="progress-bar"
                  [style.width.%]="(passwordStrength().score / 4) * 100"
                  [style.background-color]="strengthColor()"
                ></div>
              </div>
            </div>
          }
        </div>

        <div class="mb-4">
          <label for="reg-confirm-password" class="form-label">Confirm password</label>
          <input
            id="reg-confirm-password"
            [type]="showPassword() ? 'text' : 'password'"
            class="form-control"
            formControlName="confirmPassword"
            autocomplete="new-password"
            placeholder="Re-enter your password"
            [class.is-invalid]="isConfirmInvalid()"
          />
          @if (isConfirmInvalid()) {
            <div class="invalid-feedback">
              @if (form.controls.confirmPassword.hasError('required')) {
                Please confirm your password.
              } @else if (form.hasError('passwordMismatch')) {
                Passwords do not match.
              }
            </div>
          }
        </div>

        <button
          type="submit"
          class="btn-cp-primary w-100 py-2"
          [disabled]="submitting()"
        >
          @if (submitting()) {
            <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
            <span>Creating account…</span>
          } @else {
            <span>Create Account</span>
            <i class="bi bi-arrow-right" aria-hidden="true"></i>
          }
        </button>
      </form>

      <div class="mt-4 pt-3 border-top text-center small text-secondary">
        Already have an account?
        <a routerLink="/login" class="fw-semibold text-decoration-none ms-1">Sign in</a>
      </div>
    </div>
  `,
})
export class Register {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly notificationService = inject(NotificationService);
  private readonly router = inject(Router);

  protected readonly minGradYear = GRADUATION_YEAR_MIN;
  protected readonly maxGradYear = GRADUATION_YEAR_MAX;

  protected readonly submitting = signal(false);
  protected readonly showPassword = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly serverFieldErrors = signal<string[]>([]);
  protected readonly passwordPreview = signal('');

  protected readonly passwordStrength = computed(() =>
    evaluatePasswordStrength(this.passwordPreview()),
  );

  protected readonly strengthColor = computed(() => {
    const score = this.passwordStrength().score;
    if (score <= 1) return 'var(--cp-danger)';
    if (score === 2) return 'var(--cp-warning)';
    if (score === 3) return 'var(--cp-indigo)';
    return 'var(--cp-success)';
  });

  protected readonly form = this.fb.nonNullable.group(
    {
      fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]],
      email: ['', [Validators.required, Validators.email]],
      collegeName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(160)]],
      graduationYear: [
        new Date().getFullYear() + 1,
        [Validators.required, graduationYearValidator()],
      ],
      password: ['', [Validators.required, passwordStrengthValidator()]],
      confirmPassword: ['', [Validators.required]],
    },
    {
      validators: [passwordMatchValidator('password', 'confirmPassword')],
    },
  );

  protected isInvalid(
    controlName: 'fullName' | 'email' | 'collegeName' | 'graduationYear' | 'password',
  ): boolean {
    const control = this.form.controls[controlName];
    return control.invalid && (control.dirty || control.touched);
  }

  protected isConfirmInvalid(): boolean {
    const control = this.form.controls.confirmPassword;
    const touched = control.dirty || control.touched;
    return touched && (control.invalid || this.form.hasError('passwordMismatch'));
  }

  protected onSubmit(): void {
    this.errorMessage.set(null);
    this.serverFieldErrors.set([]);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    const raw = this.form.getRawValue();

    this.authService
      .register({
        fullName: raw.fullName.trim(),
        email: raw.email.trim(),
        collegeName: raw.collegeName.trim(),
        graduationYear: Number(raw.graduationYear),
        password: raw.password,
        confirmPassword: raw.confirmPassword,
      })
      .subscribe({
        next: () => {
          this.submitting.set(false);
          this.notificationService.success(
            'Account created successfully. Please sign in to continue.',
          );
          void this.router.navigate(['/login']);
        },
        error: (err) => {
          this.submitting.set(false);
          const parsed = parseApiError(err);
          this.errorMessage.set(parsed.message);
          if (parsed.errors) {
            const list = Object.values(parsed.errors)
              .flat()
              .filter((msg) => msg !== parsed.message);
            this.serverFieldErrors.set(list);
          }
        },
      });
  }
}
