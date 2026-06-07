import { ValidationResult } from '../types';

// Validates Indian phone numbers (+91 or just 10 digits)
const PHONE_REGEX = /^(?:(?:\+|0{0,2})91(\s*[\-]\s*)?|[0]?)?[6789]\d{9}$/;

export function validatePhone(value: string, customError?: string): ValidationResult {
  if (!value) {
    return { valid: false, errors: [customError || 'Phone number is required'] };
  }
  
  const normalized = value.replace(/\s+/g, '').replace(/-/g, '');
  const valid = PHONE_REGEX.test(normalized);
  
  return {
    valid,
    errors: valid ? [] : [customError || 'Invalid phone number format'],
    meta: { normalized }
  };
}
