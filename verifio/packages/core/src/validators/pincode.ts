import { ValidationResult } from '../types';

const PINCODE_REGEX = /^[1-9][0-9]{5}$/;

export function validatePincode(value: string, customError?: string): ValidationResult {
  if (!value) {
    return { valid: false, errors: [customError || 'Pincode is required'] };
  }
  
  const normalized = value.trim();
  const valid = PINCODE_REGEX.test(normalized);
  
  return {
    valid,
    errors: valid ? [] : [customError || 'Invalid Pincode format. It should be 6 digits.'],
    meta: { normalized }
  };
}
