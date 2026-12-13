export const ALLOWED_RESUME_EXTENSIONS = ['.pdf', '.docx'] as const;

export const ALLOWED_RESUME_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
] as const;

export const MAX_RESUME_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export interface FileLike {
  name: string;
  size: number;
  type: string;
}

export interface FileValidationResult {
  valid: boolean;
  error?: string;
}

export function validateResumeFile(file: FileLike | null | undefined): FileValidationResult {
  if (!file) {
    return { valid: false, error: 'Please select a PDF or DOCX resume file.' };
  }

  const lowerName = file.name.trim().toLowerCase();
  const hasAllowedExtension = ALLOWED_RESUME_EXTENSIONS.some((ext) => lowerName.endsWith(ext));

  if (!hasAllowedExtension) {
    return {
      valid: false,
      error: 'Unsupported file type. Please upload a PDF (.pdf) or Word (.docx) file.',
    };
  }

  // Some browsers/OS combinations report an empty MIME type for .docx; allow empty type when extension matches.
  const hasValidMime =
    !file.type ||
    ALLOWED_RESUME_MIME_TYPES.includes(file.type as (typeof ALLOWED_RESUME_MIME_TYPES)[number]);

  if (!hasValidMime) {
    return {
      valid: false,
      error: 'Invalid file format detected. Only PDF and DOCX files are accepted.',
    };
  }

  if (file.size <= 0) {
    return { valid: false, error: 'The selected file is empty.' };
  }

  if (file.size > MAX_RESUME_FILE_SIZE_BYTES) {
    return {
      valid: false,
      error: `File size exceeds the 5 MB limit (${formatBytes(file.size)}).`,
    };
  }

  return { valid: true };
}

export function formatBytes(bytes: number | null | undefined): string {
  if (bytes === null || bytes === undefined || Number.isNaN(bytes) || bytes < 0) {
    return '—';
  }
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}
