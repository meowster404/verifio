import { ValidationResult } from '../types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value: string, customError?: string): ValidationResult {
  if (!value) {
    return { valid: false, errors: [customError || 'Email is required'] };
  }
  
  const normalized = value.trim().toLowerCase();
  const valid = EMAIL_REGEX.test(normalized);
  
  return {
    valid,
    errors: valid ? [] : [customError || 'Invalid email format'],
    meta: { normalized }
  };
}
