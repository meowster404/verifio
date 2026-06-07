import { ValidationResult } from '../types';
import { validateEmail } from './email';

export function validateStudentEmail(value: string, customError?: string): ValidationResult {
  const emailValidation = validateEmail(value, customError || 'Student email is required');
  
  if (!emailValidation.valid) {
    return emailValidation;
  }
  
  const normalized = value.trim().toLowerCase();
  // Basic check for .edu or .ac.in
  const isStudent = normalized.endsWith('.edu') || normalized.endsWith('.ac.in') || normalized.endsWith('.edu.in');
  
  return {
    valid: isStudent,
    errors: isStudent ? [] : [customError || 'Must be a valid student email address (.edu, .ac.in)'],
    meta: { normalized }
  };
}
