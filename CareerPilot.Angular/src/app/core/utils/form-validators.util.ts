import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export interface PasswordStrengthResult {
  score: number; // 0 to 4
  label: 'Weak' | 'Fair' | 'Good' | 'Strong';
  hasMinLength: boolean;
  hasUppercase: boolean;
  hasLowercase: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
}

export const GRADUATION_YEAR_MIN = 2000;
export const GRADUATION_YEAR_MAX = 2036;

export function evaluatePasswordStrength(password: string): PasswordStrengthResult {
  const value = password ?? '';
  const hasMinLength = value.length >= 8;
  const hasUppercase = /[A-Z]/.test(value);
  const hasLowercase = /[a-z]/.test(value);
  const hasNumber = /\d/.test(value);
  const hasSpecial = /[^A-Za-z0-9]/.test(value);

  let score = 0;
  if (hasMinLength) score += 1;
  if (hasUppercase && hasLowercase) score += 1;
  if (hasNumber) score += 1;
  if (hasSpecial) score += 1;

  const label: PasswordStrengthResult['label'] =
    score <= 1 ? 'Weak' : score === 2 ? 'Fair' : score === 3 ? 'Good' : 'Strong';

  return {
    score,
    label,
    hasMinLength,
    hasUppercase,
    hasLowercase,
    hasNumber,
    hasSpecial,
  };
}

export function passwordStrengthValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value ?? '');
    if (!value) {
      return null;
    }

    const strength = evaluatePasswordStrength(value);
    if (!strength.hasMinLength || !strength.hasUppercase || !strength.hasLowercase || !strength.hasNumber) {
      return {
        weakPassword: {
          hasMinLength: strength.hasMinLength,
          hasUppercase: strength.hasUppercase,
          hasLowercase: strength.hasLowercase,
          hasNumber: strength.hasNumber,
        },
      };
    }

    return null;
  };
}

export function passwordMatchValidator(
  passwordControlName: string,
  confirmControlName: string,
): ValidatorFn {
  return (group: AbstractControl): ValidationErrors | null => {
    const password = group.get(passwordControlName)?.value;
    const confirm = group.get(confirmControlName)?.value;

    if (!confirm) {
      return null;
    }

    return password === confirm ? null : { passwordMismatch: true };
  };
}

export function isValidGraduationYear(year: unknown): boolean {
  const numeric = typeof year === 'number' ? year : Number(year);
  if (!Number.isInteger(numeric)) {
    return false;
  }
  return numeric >= GRADUATION_YEAR_MIN && numeric <= GRADUATION_YEAR_MAX;
}

export function graduationYearValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (control.value === null || control.value === undefined || control.value === '') {
      return null;
    }
    return isValidGraduationYear(control.value) ? null : { invalidGraduationYear: true };
  };
}
