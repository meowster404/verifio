import { useVerifio } from './useVerifio';
import {
  validatePAN,
  validateGST,
  validateAadhaar,
  validateEmail,
  validateStudentEmail,
  validatePhone,
  validatePincode,
  validateURL,
  validateIFSC,
} from '@meowster404/verifio';

export { useVerifio };

export function usePANValidation(initialValue?: string, onChange?: (val: string, valid: boolean) => void) {
  return useVerifio({
    initialValue,
    validator: validatePAN,
    onChange,
    format: (val) => val.toUpperCase()
  });
}

export function useGSTValidation(initialValue?: string, onChange?: (val: string, valid: boolean) => void) {
  return useVerifio({
    initialValue,
    validator: validateGST,
    onChange,
    format: (val) => val.toUpperCase()
  });
}

export function useAadhaarValidation(initialValue?: string, onChange?: (val: string, valid: boolean) => void) {
  return useVerifio({
    initialValue,
    validator: validateAadhaar,
    onChange,
    // Add spaces every 4 digits for aadhaar display if desired, 
    // but better to handle strictly on input
    format: (val) => {
      const digits = val.replace(/\D/g, '');
      return digits.replace(/(.{4})/g, '$1 ').trim().substring(0, 14);
    }
  });
}

export function useEmailValidation(initialValue?: string, onChange?: (val: string, valid: boolean) => void) {
  return useVerifio({
    initialValue,
    validator: validateEmail,
    onChange
  });
}

export function useStudentEmailValidation(initialValue?: string, onChange?: (val: string, valid: boolean) => void) {
  return useVerifio({
    initialValue,
    validator: validateStudentEmail,
    onChange
  });
}

export function usePhoneValidation(initialValue?: string, onChange?: (val: string, valid: boolean) => void) {
  return useVerifio({
    initialValue,
    validator: validatePhone,
    onChange
  });
}

export function usePincodeValidation(initialValue?: string, onChange?: (val: string, valid: boolean) => void) {
  return useVerifio({
    initialValue,
    validator: validatePincode,
    onChange
  });
}

export function useURLValidation(initialValue?: string, onChange?: (val: string, valid: boolean) => void) {
  return useVerifio({
    initialValue,
    validator: validateURL,
    onChange
  });
}

export function useIFSCValidation(initialValue?: string, onChange?: (val: string, valid: boolean) => void) {
  return useVerifio({
    initialValue,
    validator: validateIFSC,
    onChange
  });
}
