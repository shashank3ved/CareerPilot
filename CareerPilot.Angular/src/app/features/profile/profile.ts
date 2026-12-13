import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProfileService } from '../../core/services/profile.service';
import { NotificationService } from '../../core/services/notification.service';
import { parseApiError } from '../../core/utils/api-error.util';
import {
  GRADUATION_YEAR_MAX,
  GRADUATION_YEAR_MIN,
  graduationYearValidator,
} from '../../core/utils/form-validators.util';
import { StudentProfile } from '../../shared/models';
import { LoadingSkeleton } from '../../shared/components/loading-skeleton/loading-skeleton';
import { ErrorState } from '../../shared/components/error-state/error-state';

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule, LoadingSkeleton, ErrorState],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3 mb-4">
      <div>
        <h1 class="h3 fw-bold mb-1">Student Profile</h1>
        <p class="text-secondary mb-0">
          Keep your academic details and career bio current for accurate job matching.
        </p>
      </div>
      @if (!loading() && profile() && !editing()) {
        <button type="button" class="btn-cp-primary" (click)="startEditing()">
          <i class="bi bi-pencil-square" aria-hidden="true"></i>
          <span>Edit Profile</span>
        </button>
      }
    </div>

    @if (loading()) {
      <app-loading-skeleton variant="detail" />
    } @else if (errorMessage()) {
      <app-error-state
        title="Unable to load profile"
        [message]="errorMessage()!"
        (retry)="loadProfile()"
      />
    } @else if (profile(); as student) {
      <div class="cp-card p-4 p-md-5">
        @if (!editing()) {
          <div class="d-flex flex-column flex-sm-row align-items-sm-center gap-3 pb-4 mb-4 border-bottom">
            <div
              class="d-flex align-items-center justify-content-center rounded-3 text-white fw-bold fs-4 flex-shrink-0"
              style="width: 56px; height: 56px; background-color: var(--cp-navy);"
            >
              {{ initials(student.fullName) }}
            </div>
            <div>
              <h2 class="h4 fw-bold mb-1">{{ student.fullName }}</h2>
              <div class="cp-meta">
                <span>{{ student.email }}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{{ student.collegeName }}</span>
                <span aria-hidden="true">&middot;</span>
                <span class="cp-mono">Class of {{ student.graduationYear }}</span>
              </div>
            </div>
          </div>

          <div class="row g-4">
            <div class="col-12 col-md-6">
              <div class="small text-secondary mb-1">Full Name</div>
              <div class="fw-medium">{{ student.fullName }}</div>
            </div>
            <div class="col-12 col-md-6">
              <div class="small text-secondary mb-1">Email Address</div>
              <div class="fw-medium">{{ student.email }}</div>
            </div>
            <div class="col-12 col-md-6">
              <div class="small text-secondary mb-1">College / University</div>
              <div class="fw-medium">{{ student.collegeName }}</div>
            </div>
            <div class="col-12 col-md-6">
              <div class="small text-secondary mb-1">Graduation Year</div>
              <div class="fw-medium cp-mono">{{ student.graduationYear }}</div>
            </div>
            <div class="col-12">
              <div class="small text-secondary mb-1">Bio</div>
              <p class="mb-0" style="max-width: 72ch; white-space: pre-line;">
                {{ student.bio || 'No bio added yet. Edit your profile to introduce your interests and career goals.' }}
              </p>
            </div>
          </div>
        } @else {
          @if (saveError()) {
            <div
              class="alert small py-2 px-3 mb-4"
              style="background-color: var(--cp-danger-soft); border: 1px solid #fecaca; color: var(--cp-danger); border-radius: 8px;"
              role="alert"
            >
              {{ saveError() }}
            </div>
          }

          <form [formGroup]="form" (ngSubmit)="onSave()" novalidate>
            <div class="row g-3">
              <div class="col-12 col-md-6">
                <label for="profile-fullname" class="form-label">Full name</label>
                <input
                  id="profile-fullname"
                  type="text"
                  class="form-control"
                  formControlName="fullName"
                  [class.is-invalid]="isInvalid('fullName')"
                />
                @if (isInvalid('fullName')) {
                  <div class="invalid-feedback">Full name is required (min 2 characters).</div>
                }
              </div>

              <div class="col-12 col-md-6">
                <label for="profile-email" class="form-label">Email address</label>
                <input
                  id="profile-email"
                  type="email"
                  class="form-control"
                  [value]="student.email"
                  readonly
                  disabled
                />
                <div class="form-text">Email address is managed by your account credentials.</div>
              </div>

              <div class="col-12 col-md-8">
                <label for="profile-college" class="form-label">College / University</label>
                <input
                  id="profile-college"
                  type="text"
                  class="form-control"
                  formControlName="collegeName"
                  [class.is-invalid]="isInvalid('collegeName')"
                />
                @if (isInvalid('collegeName')) {
                  <div class="invalid-feedback">College name is required.</div>
                }
              </div>

              <div class="col-12 col-md-4">
                <label for="profile-grad-year" class="form-label">Graduation year</label>
                <input
                  id="profile-grad-year"
                  type="number"
                  class="form-control cp-mono"
                  formControlName="graduationYear"
                  [min]="minGradYear"
                  [max]="maxGradYear"
                  [class.is-invalid]="isInvalid('graduationYear')"
                />
                @if (isInvalid('graduationYear')) {
                  <div class="invalid-feedback">
                    Enter a year between {{ minGradYear }} and {{ maxGradYear }}.
                  </div>
                }
              </div>

              <div class="col-12">
                <label for="profile-bio" class="form-label">Bio</label>
                <textarea
                  id="profile-bio"
                  rows="4"
                  class="form-control"
                  formControlName="bio"
                  placeholder="Share your major, target roles, projects, or career goals..."
                  [class.is-invalid]="isInvalid('bio')"
                ></textarea>
                @if (isInvalid('bio')) {
                  <div class="invalid-feedback">Bio cannot exceed 1000 characters.</div>
                }
              </div>
            </div>

            <div class="d-flex justify-content-end gap-2 mt-4 pt-3 border-top">
              <button
                type="button"
                class="btn-cp-secondary"
                [disabled]="saving()"
                (click)="cancelEditing()"
              >
                Cancel
              </button>
              <button type="submit" class="btn-cp-primary" [disabled]="saving()">
                @if (saving()) {
                  <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  <span>Saving…</span>
                } @else {
                  <i class="bi bi-check2" aria-hidden="true"></i>
                  <span>Save Changes</span>
                }
              </button>
            </div>
          </form>
        }
      </div>
    }
  `,
})
export class Profile implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly profileService = inject(ProfileService);
  private readonly notificationService = inject(NotificationService);

  protected readonly minGradYear = GRADUATION_YEAR_MIN;
  protected readonly maxGradYear = GRADUATION_YEAR_MAX;

  protected readonly loading = signal(true);
  protected readonly saving = signal(false);
  protected readonly editing = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly saveError = signal<string | null>(null);
  protected readonly profile = signal<StudentProfile | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(120)]],
    collegeName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(160)]],
    graduationYear: [2026, [Validators.required, graduationYearValidator()]],
    bio: ['', [Validators.maxLength(1000)]],
  });

  ngOnInit(): void {
    this.loadProfile();
  }

  protected loadProfile(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    this.profileService.getProfile().subscribe({
      next: (data) => {
        this.profile.set(data);
        this.syncForm(data);
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(parseApiError(err).message);
        this.loading.set(false);
      },
    });
  }

  protected startEditing(): void {
    const current = this.profile();
    if (current) {
      this.syncForm(current);
    }
    this.saveError.set(null);
    this.editing.set(true);
  }

  protected cancelEditing(): void {
    const current = this.profile();
    if (current) {
      this.syncForm(current);
    }
    this.saveError.set(null);
    this.editing.set(false);
  }

  protected isInvalid(name: 'fullName' | 'collegeName' | 'graduationYear' | 'bio'): boolean {
    const ctrl = this.form.controls[name];
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  protected onSave(): void {
    this.saveError.set(null);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving.set(true);
    const raw = this.form.getRawValue();

    this.profileService
      .updateProfile({
        fullName: raw.fullName.trim(),
        collegeName: raw.collegeName.trim(),
        graduationYear: Number(raw.graduationYear),
        bio: raw.bio.trim() || null,
      })
      .subscribe({
        next: (updated) => {
          this.profile.set(updated);
          this.syncForm(updated);
          this.saving.set(false);
          this.editing.set(false);
          this.notificationService.success('Profile updated successfully.');
        },
        error: (err) => {
          this.saving.set(false);
          this.saveError.set(parseApiError(err).message);
        },
      });
  }

  protected initials(name: string): string {
    const parts = (name || 'ST').trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }

  private syncForm(profile: StudentProfile): void {
    this.form.reset({
      fullName: profile.fullName ?? '',
      collegeName: profile.collegeName ?? '',
      graduationYear: profile.graduationYear ?? new Date().getFullYear() + 1,
      bio: profile.bio ?? '',
    });
  }
}
