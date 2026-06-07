import { ValidationResult } from '../types';
import { validatePAN } from './pan';

const GST_REGEX = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

export function validateGST(value: string, customError?: string): ValidationResult {
  if (!value) {
    return { valid: false, errors: [customError || 'GST is required'] };
  }
  
  const normalized = value.trim().toUpperCase();
  const valid = GST_REGEX.test(normalized);
  
  if (valid) {
    // Optionally validate the PAN embedded in GST
    const panPart = normalized.substring(2, 12);
    const panValidation = validatePAN(panPart);
    if (!panValidation.valid) {
      return {
        valid: false,
        errors: [customError || 'Invalid PAN embedded within GST number'],
        meta: { normalized }
      };
    }
  }
  
  return {
    valid,
    errors: valid ? [] : [customError || 'Invalid GST format'],
    meta: { normalized }
  };
}
