import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluatePasswordStrength, isValidGraduationYear } from './form-validators.util';

test('evaluatePasswordStrength scores weak, fair, good, and strong passwords', () => {
  assert.equal(evaluatePasswordStrength('abc').label, 'Weak');
  assert.equal(evaluatePasswordStrength('abcdefgh').label, 'Weak');
  assert.equal(evaluatePasswordStrength('Abcdefgh').label, 'Fair');
  assert.equal(evaluatePasswordStrength('Abcdefg1').label, 'Good');
  assert.equal(evaluatePasswordStrength('Abcdef1!').label, 'Strong');
});

test('isValidGraduationYear enforces integer bounds', () => {
  assert.equal(isValidGraduationYear(2026), true);
  assert.equal(isValidGraduationYear('2028'), true);
  assert.equal(isValidGraduationYear(1995), false);
  assert.equal(isValidGraduationYear(2050), false);
  assert.equal(isValidGraduationYear(2026.5), false);
  assert.equal(isValidGraduationYear('not-a-year'), false);
});
