import { ValidationResult } from '../types';

const PAN_REGEX = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;

export function validatePAN(value: string, customError?: string): ValidationResult {
  if (!value) {
    return { valid: false, errors: [customError || 'PAN is required'] };
  }
  
  const normalized = value.trim().toUpperCase();
  const valid = PAN_REGEX.test(normalized);
  
  return {
    valid,
    errors: valid ? [] : [customError || 'Invalid PAN format. Example: ABCDE1234F'],
    meta: { normalized }
  };
}
