import { ValidationResult } from '../types';

const AADHAAR_REGEX = /^[2-9]{1}[0-9]{11}$/;

export function validateAadhaar(value: string, customError?: string): ValidationResult {
  if (!value) {
    return { valid: false, errors: [customError || 'Aadhaar is required'] };
  }
  
  // Remove spaces for validation
  const normalized = value.replace(/\s+/g, '');
  const valid = AADHAAR_REGEX.test(normalized);
  
  return {
    valid,
    errors: valid ? [] : [customError || 'Invalid Aadhaar format. It should be 12 digits.'],
    meta: { normalized, formatted: normalized.replace(/(.{4})/g, '$1 ').trim() }
  };
}
