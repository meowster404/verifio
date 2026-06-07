import { ValidationResult } from '../types';

export function validateURL(value: string, customError?: string): ValidationResult {
  if (!value) {
    return { valid: false, errors: [customError || 'URL is required'] };
  }
  
  try {
    const url = new URL(value);
    const valid = url.protocol === 'http:' || url.protocol === 'https:';
    
    return {
      valid,
      errors: valid ? [] : [customError || 'URL must use http or https protocol'],
      meta: { normalized: url.href }
    };
  } catch {
    return {
      valid: false,
      errors: [customError || 'Invalid URL format'],
      meta: { normalized: value }
    };
  }
}
