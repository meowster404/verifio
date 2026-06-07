import { describe, it, expect } from 'vitest';
import { 
  validatePAN, 
  validateGST, 
  validateAadhaar, 
  validateEmail 
} from '../src/index';

describe('Validators', () => {
  it('validates PAN correctly', () => {
    expect(validatePAN('ABCDE1234F').valid).toBe(true);
    expect(validatePAN('abcde1234f').valid).toBe(true);
    expect(validatePAN('ABCDE1234').valid).toBe(false);
  });

  it('validates GST correctly', () => {
    expect(validateGST('22AAAAA0000A1Z5').valid).toBe(true);
    expect(validateGST('22AAAAA0000A1Z').valid).toBe(false);
  });

  it('validates Aadhaar correctly', () => {
    expect(validateAadhaar('234567890123').valid).toBe(true);
    expect(validateAadhaar('2345 6789 0123').valid).toBe(true);
    expect(validateAadhaar('123456789012').valid).toBe(false); // Can't start with 0 or 1
  });

  it('validates Email correctly', () => {
    expect(validateEmail('test@example.com').valid).toBe(true);
    expect(validateEmail('invalid-email').valid).toBe(false);
  });
});
