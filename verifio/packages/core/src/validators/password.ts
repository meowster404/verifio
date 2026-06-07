import { ValidationResult } from '../types';

export interface PasswordRequirements {
  minLength?: number;
  requireUppercase?: boolean;
  requireLowercase?: boolean;
  requireNumber?: boolean;
  requireSpecial?: boolean;
}

const DEFAULT_REQ: PasswordRequirements = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumber: true,
  requireSpecial: true,
};

export function validatePassword(
  value: string, 
  requirements: PasswordRequirements = DEFAULT_REQ,
  customError?: string
): ValidationResult {
  if (!value) {
    return { valid: false, errors: [customError || 'Password is required'] };
  }
  
  const errors: string[] = [];
  const req = { ...DEFAULT_REQ, ...requirements };
  
  if (req.minLength && value.length < req.minLength) {
    errors.push(`Password must be at least ${req.minLength} characters long`);
  }
  if (req.requireUppercase && !/[A-Z]/.test(value)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  if (req.requireLowercase && !/[a-z]/.test(value)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  if (req.requireNumber && !/[0-9]/.test(value)) {
    errors.push('Password must contain at least one number');
  }
  if (req.requireSpecial && !/[^A-Za-z0-9]/.test(value)) {
    errors.push('Password must contain at least one special character');
  }
  
  if (customError && errors.length > 0) {
    return { valid: false, errors: [customError] };
  }
  
  return {
    valid: errors.length === 0,
    errors,
  };
}
