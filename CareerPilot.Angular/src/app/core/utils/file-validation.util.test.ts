import test from 'node:test';
import assert from 'node:assert/strict';
import {
  validateResumeFile,
  formatBytes,
  MAX_RESUME_FILE_SIZE_BYTES,
} from './file-validation.util';

test('validateResumeFile accepts valid PDF and DOCX files', () => {
  assert.equal(
    validateResumeFile({ name: 'Alex_Resume.pdf', size: 120_000, type: 'application/pdf' }).valid,
    true,
  );
  assert.equal(
    validateResumeFile({
      name: 'CV.docx',
      size: 45_000,
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    }).valid,
    true,
  );
  assert.equal(
    validateResumeFile({ name: 'CV.DOCX', size: 45_000, type: '' }).valid,
    true,
  );
});

test('validateResumeFile rejects unsupported extensions, empty files, and oversized files', () => {
  assert.equal(
    validateResumeFile({ name: 'photo.png', size: 1000, type: 'image/png' }).valid,
    false,
  );
  assert.equal(
    validateResumeFile({ name: 'empty.pdf', size: 0, type: 'application/pdf' }).valid,
    false,
  );
  assert.equal(
    validateResumeFile({
      name: 'huge.pdf',
      size: MAX_RESUME_FILE_SIZE_BYTES + 1,
      type: 'application/pdf',
    }).valid,
    false,
  );
});

test('formatBytes formats bytes, KB, and MB cleanly', () => {
  assert.equal(formatBytes(512), '512 B');
  assert.equal(formatBytes(2048), '2.0 KB');
  assert.equal(formatBytes(1024 * 1024 * 2.5), '2.50 MB');
  assert.equal(formatBytes(null), '—');
});
