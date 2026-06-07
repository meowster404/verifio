import { ValidationResult } from '../types';

const IFSC_REGEX = /^[A-Z]{4}0[A-Z0-9]{6}$/;

export function validateIFSC(value: string, customError?: string): ValidationResult {
  if (!value) {
    return { valid: false, errors: [customError || 'IFSC is required'] };
  }
  
  const normalized = value.trim().toUpperCase();
  const valid = IFSC_REGEX.test(normalized);
  
  return {
    valid,
    errors: valid ? [] : [customError || 'Invalid IFSC format. Example: SBIN0001234'],
    meta: { normalized }
  };
}
