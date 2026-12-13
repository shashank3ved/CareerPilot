import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { forkJoin } from 'rxjs';
import { SkillsService } from '../../core/services/skills.service';
import { NotificationService } from '../../core/services/notification.service';
import { ConfirmDialogService } from '../../core/services/confirm-dialog.service';
import { parseApiError } from '../../core/utils/api-error.util';
import { ProficiencyLevel, Skill, StudentSkill } from '../../shared/models';
import { LoadingSkeleton } from '../../shared/components/loading-skeleton/loading-skeleton';
import { ErrorState } from '../../shared/components/error-state/error-state';
import { EmptyState } from '../../shared/components/empty-state/empty-state';
import { ProgressBar } from '../../shared/components/progress-bar/progress-bar';

@Component({
  selector: 'app-skills',
  imports: [ReactiveFormsModule, LoadingSkeleton, ErrorState, EmptyState, ProgressBar],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
      <div>
        <h1 class="h3 fw-bold mb-1">Skills Management</h1>
        <p class="text-secondary mb-0">
          Add technical and professional skills and track your proficiency level for job matching.
        </p>
      </div>
      <div class="small text-secondary cp-mono">
        {{ studentSkills().length }} skills tracked
      </div>
    </div>

    @if (loading()) {
      <app-loading-skeleton variant="table" [count]="5" />
    } @else if (errorMessage()) {
      <app-error-state
        title="Unable to load skills"
        [message]="errorMessage()!"
        (retry)="loadData()"
      />
    } @else {
      <div class="row g-4">
        <!-- Add Skill Form -->
        <div class="col-12 col-lg-4">
          <div class="cp-card p-4">
            <h2 class="h6 fw-semibold mb-1">Add a Skill</h2>
            <p class="small text-secondary mb-3">
              Select a skill from the platform catalog and set your current proficiency.
            </p>

            @if (addError()) {
              <div
                class="alert small py-2 px-3 mb-3"
                style="background-color: var(--cp-danger-soft); border: 1px solid #fecaca; color: var(--cp-danger); border-radius: 8px;"
                role="alert"
              >
                {{ addError() }}
              </div>
            }

            <form [formGroup]="addForm" (ngSubmit)="onAddSkill()" novalidate>
              <div class="mb-3">
                <label for="skill-select" class="form-label">Skill</label>
                <select
                  id="skill-select"
                  class="form-select"
                  formControlName="skillId"
                  [class.is-invalid]="isAddInvalid('skillId')"
                >
                  <option value="">Choose a skill…</option>
                  @for (skill of availableCatalogSkills(); track skill.id) {
                    <option [value]="skill.id">
                      {{ skill.name }}@if (skill.category) { ({{ skill.category }})}
                    </option>
                  }
                </select>
                @if (isAddInvalid('skillId')) {
                  <div class="invalid-feedback">Please select a skill.</div>
                }
              </div>

              <div class="mb-4">
                <label for="proficiency-select" class="form-label">Proficiency level</label>
                <select
                  id="proficiency-select"
                  class="form-select"
                  formControlName="proficiencyLevel"
                >
                  @for (level of proficiencyLevels; track level) {
                    <option [value]="level">{{ level }}</option>
                  }
                </select>
              </div>

              <button
                type="submit"
                class="btn-cp-primary w-100"
                [disabled]="adding() || availableCatalogSkills().length === 0"
              >
                @if (adding()) {
                  <span class="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                  <span>Adding…</span>
                } @else {
                  <i class="bi bi-plus-lg" aria-hidden="true"></i>
                  <span>Add Skill</span>
                }
              </button>

              @if (catalogSkills().length === 0) {
                <p class="small text-secondary mt-3 mb-0">
                  No skills returned from the catalog API yet.
                </p>
              } @else if (availableCatalogSkills().length === 0) {
                <p class="small text-secondary mt-3 mb-0">
                  All available catalog skills are already in your profile.
                </p>
              }
            </form>
          </div>
        </div>

        <!-- Current Skills List -->
        <div class="col-12 col-lg-8">
          <div class="cp-card p-4">
            <!-- Search and Filters -->
            <div class="row g-2 align-items-center mb-4">
              <div class="col-12 col-md-5">
                <label for="skills-search" class="visually-hidden">Search your skills</label>
                <div class="input-group">
                  <span class="input-group-text bg-white border-end-0 text-secondary">
                    <i class="bi bi-search" aria-hidden="true"></i>
                  </span>
                  <input
                    id="skills-search"
                    type="search"
                    class="form-control border-start-0"
                    placeholder="Search skills…"
                    [value]="searchQuery()"
                    (input)="onSearchChange($event)"
                  />
                </div>
              </div>

              <div class="col-12 col-sm-6 col-md-3">
                <label for="skills-category-filter" class="visually-hidden">Filter by category</label>
                <select
                  id="skills-category-filter"
                  class="form-select"
                  [value]="selectedCategory()"
                  (change)="onCategoryChange($event)"
                >
                  <option value="ALL">All Categories</option>
                  @for (cat of categories(); track cat) {
                    <option [value]="cat">{{ cat }}</option>
                  }
                </select>
              </div>

              <div class="col-12 col-sm-6 col-md-4 d-flex justify-content-md-end">
                <div class="cp-segmented w-100 justify-content-between" role="group" aria-label="Filter by proficiency">
                  <button
                    type="button"
                    class="cp-segmented-btn flex-fill"
                    [class.is-active]="selectedLevel() === 'ALL'"
                    (click)="selectedLevel.set('ALL')"
                  >
                    All
                  </button>
                  @for (level of proficiencyLevels; track level) {
                    <button
                      type="button"
                      class="cp-segmented-btn flex-fill"
                      [class.is-active]="selectedLevel() === level"
                      (click)="selectedLevel.set(level)"
                    >
                      {{ level.slice(0, 3) }}
                    </button>
                  }
                </div>
              </div>
            </div>

            @if (studentSkills().length === 0) {
              <app-empty-state
                icon="bi-layers"
                title="No skills added yet"
                description="Use the form on the left to add your programming languages, frameworks, and tools."
              />
            } @else if (filteredSkills().length === 0) {
              <div class="py-5 text-center">
                <p class="text-secondary mb-3">No skills match your current search or filter.</p>
                <button type="button" class="btn-cp-secondary btn-sm" (click)="resetFilters()">
                  Clear Filters
                </button>
              </div>
            } @else {
              <div class="d-flex flex-column">
                @for (item of filteredSkills(); track item.id) {
                  <div class="py-3 border-bottom d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                    <div class="min-w-0 flex-grow-1">
                      <div class="d-flex align-items-center gap-2 flex-wrap">
                        <span class="fw-semibold text-dark">{{ item.skillName }}</span>
                        @if (item.category) {
                          <span class="small text-secondary">&middot; {{ item.category }}</span>
                        }
                      </div>
                      <div class="mt-2" style="max-width: 240px;">
                        <app-progress-bar
                          [value]="proficiencyPercent(item.proficiencyLevel)"
                          [label]="item.proficiencyLevel"
                          [showPercentage]="false"
                          [height]="6"
                          [tone]="proficiencyTone(item.proficiencyLevel)"
                        />
                      </div>
                    </div>

                    <div class="d-flex align-items-center gap-2 flex-shrink-0">
                      <label [attr.for]="'level-' + item.id" class="visually-hidden">
                        Proficiency for {{ item.skillName }}
                      </label>
                      <select
                        [id]="'level-' + item.id"
                        class="form-select form-select-sm"
                        style="width: 145px;"
                        [value]="item.proficiencyLevel"
                        [disabled]="updatingId() === item.id || deletingId() === item.id"
                        (change)="onUpdateProficiency(item, $event)"
                      >
                        @for (level of proficiencyLevels; track level) {
                          <option [value]="level" [selected]="item.proficiencyLevel === level">
                            {{ level }}
                          </option>
                        }
                      </select>

                      <button
                        type="button"
                        class="btn-cp-danger btn-sm"
                        [disabled]="deletingId() === item.id"
                        [attr.aria-label]="'Remove ' + item.skillName"
                        (click)="onDeleteSkill(item)"
                      >
                        <i class="bi bi-trash3" aria-hidden="true"></i>
                      </button>
                    </div>
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </div>
    }
  `,
})
export class Skills implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly skillsService = inject(SkillsService);
  private readonly notificationService = inject(NotificationService);
  private readonly confirmDialog = inject(ConfirmDialogService);

  protected readonly proficiencyLevels: ProficiencyLevel[] = [
    'Beginner',
    'Intermediate',
    'Advanced',
  ];

  protected readonly loading = signal(true);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly catalogSkills = signal<Skill[]>([]);
  protected readonly studentSkills = signal<StudentSkill[]>([]);

  protected readonly adding = signal(false);
  protected readonly addError = signal<string | null>(null);
  protected readonly updatingId = signal<string | null>(null);
  protected readonly deletingId = signal<string | null>(null);

  protected readonly searchQuery = signal('');
  protected readonly selectedCategory = signal('ALL');
  protected readonly selectedLevel = signal<'ALL' | ProficiencyLevel>('ALL');

  protected readonly addForm = this.fb.nonNullable.group({
    skillId: ['', [Validators.required]],
    proficiencyLevel: ['Intermediate' as ProficiencyLevel, [Validators.required]],
  });

  protected readonly availableCatalogSkills = computed(() => {
    const ownedIds = new Set(this.studentSkills().map((s) => s.skillId));
    return this.catalogSkills().filter((s) => !ownedIds.has(s.id));
  });

  protected readonly categories = computed(() => {
    const set = new Set<string>();
    for (const s of this.studentSkills()) {
      if (s.category) {
        set.add(s.category);
      }
    }
    return Array.from(set).sort();
  });

  protected readonly filteredSkills = computed(() => {
    const q = this.searchQuery().trim().toLowerCase();
    const cat = this.selectedCategory();
    const level = this.selectedLevel();

    return this.studentSkills().filter((item) => {
      if (cat !== 'ALL' && item.category !== cat) return false;
      if (level !== 'ALL' && item.proficiencyLevel !== level) return false;
      if (q) {
        const hay = `${item.skillName} ${item.category ?? ''}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  });

  ngOnInit(): void {
    this.loadData();
  }

  protected loadData(): void {
    this.loading.set(true);
    this.errorMessage.set(null);

    forkJoin({
      catalog: this.skillsService.getAllSkills(),
      student: this.skillsService.getStudentSkills(),
    }).subscribe({
      next: ({ catalog, student }) => {
        this.catalogSkills.set(catalog);
        this.studentSkills.set(student);
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(parseApiError(err).message);
        this.loading.set(false);
      },
    });
  }

  protected isAddInvalid(controlName: 'skillId'): boolean {
    const ctrl = this.addForm.controls[controlName];
    return ctrl.invalid && (ctrl.dirty || ctrl.touched);
  }

  protected onAddSkill(): void {
    this.addError.set(null);
    if (this.addForm.invalid) {
      this.addForm.markAllAsTouched();
      return;
    }

    const { skillId, proficiencyLevel } = this.addForm.getRawValue();
    this.adding.set(true);

    this.skillsService.addStudentSkill({ skillId, proficiencyLevel }).subscribe({
      next: (created) => {
        const catalogMatch = this.catalogSkills().find((c) => c.id === skillId);
        const enriched: StudentSkill = {
          ...created,
          skillName:
            created.skillName !== 'Unnamed Skill'
              ? created.skillName
              : (catalogMatch?.name ?? created.skillName),
          category: created.category ?? catalogMatch?.category,
        };
        this.studentSkills.update((list) => [enriched, ...list]);
        this.addForm.reset({ skillId: '', proficiencyLevel: 'Intermediate' });
        this.adding.set(false);
        this.notificationService.success(`Added ${enriched.skillName} to your skills.`);
      },
      error: (err) => {
        this.adding.set(false);
        this.addError.set(parseApiError(err).message);
      },
    });
  }

  protected onUpdateProficiency(item: StudentSkill, event: Event): void {
    const select = event.target as HTMLSelectElement;
    const newLevel = select.value as ProficiencyLevel;
    if (newLevel === item.proficiencyLevel) return;

    this.updatingId.set(item.id);
    this.skillsService.updateStudentSkill(item.id, { proficiencyLevel: newLevel }).subscribe({
      next: (updated) => {
        this.studentSkills.update((list) =>
          list.map((s) =>
            s.id === item.id
              ? { ...s, proficiencyLevel: updated.proficiencyLevel ?? newLevel }
              : s,
          ),
        );
        this.updatingId.set(null);
        this.notificationService.success(`Updated ${item.skillName} to ${newLevel}.`);
      },
      error: (err) => {
        select.value = item.proficiencyLevel;
        this.updatingId.set(null);
        this.notificationService.error(parseApiError(err).message);
      },
    });
  }

  protected async onDeleteSkill(item: StudentSkill): Promise<void> {
    const confirmed = await this.confirmDialog.confirm({
      title: `Remove ${item.skillName}?`,
      message:
        'Removing this skill from your profile will affect future job match calculations.',
      confirmLabel: 'Remove Skill',
      destructive: true,
    });

    if (!confirmed) return;

    this.deletingId.set(item.id);
    this.skillsService.deleteStudentSkill(item.id).subscribe({
      next: () => {
        this.studentSkills.update((list) => list.filter((s) => s.id !== item.id));
        this.deletingId.set(null);
        this.notificationService.success(`Removed ${item.skillName}.`);
      },
      error: (err) => {
        this.deletingId.set(null);
        this.notificationService.error(parseApiError(err).message);
      },
    });
  }

  protected onSearchChange(event: Event): void {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  protected onCategoryChange(event: Event): void {
    this.selectedCategory.set((event.target as HTMLSelectElement).value);
  }

  protected resetFilters(): void {
    this.searchQuery.set('');
    this.selectedCategory.set('ALL');
    this.selectedLevel.set('ALL');
  }

  protected proficiencyPercent(level: ProficiencyLevel): number {
    if (level === 'Advanced') return 100;
    if (level === 'Intermediate') return 66;
    return 33;
  }

  protected proficiencyTone(level: ProficiencyLevel): 'success' | 'indigo' | 'warning' {
    if (level === 'Advanced') return 'success';
    if (level === 'Intermediate') return 'indigo';
    return 'warning';
  }
}
