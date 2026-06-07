import { useState, useCallback } from 'react';
import { ValidationResult } from '@meowster404/verifio';

export interface UseVerifioProps {
  initialValue?: string;
  validator: (value: string) => ValidationResult;
  onChange?: (value: string, isValid: boolean) => void;
  format?: (value: string) => string;
}

export interface UseVerifioReturn {
  value: string;
  setValue: (value: string) => void;
  valid: boolean;
  error: string | null;
  validate: () => boolean;
  reset: () => void;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function useVerifio({ 
  initialValue = '', 
  validator, 
  onChange,
  format 
}: UseVerifioProps): UseVerifioReturn {
  const [value, setInternalValue] = useState(initialValue);
  const [error, setError] = useState<string | null>(null);
  const [valid, setValid] = useState<boolean>(true); // start true unless validated

  const validate = useCallback((currentValue: string = value) => {
    if (!currentValue) {
      setValid(true);
      setError(null);
      return true;
    }
    const result = validator(currentValue);
    setValid(result.valid);
    setError(result.valid ? null : result.errors[0] || 'Invalid input');
    return result.valid;
  }, [value, validator]);

  const setValue = useCallback((newValue: string) => {
    const formattedValue = format ? format(newValue) : newValue;
    setInternalValue(formattedValue);
  }, [format]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    const formattedValue = format ? format(newValue) : newValue;
    setInternalValue(formattedValue);
    
    // Auto-validate on change if there's already an error, or we could wait for blur
    if (error) {
      const result = validator(formattedValue);
      setValid(result.valid);
      setError(result.valid ? null : result.errors[0] || 'Invalid input');
      onChange?.(formattedValue, result.valid);
    } else {
      onChange?.(formattedValue, true); // Assuming optimistic valid until blur/submit
    }
  }, [error, validator, onChange, format]);

  const reset = useCallback(() => {
    setInternalValue('');
    setError(null);
    setValid(true);
  }, []);

  return {
    value,
    setValue,
    valid,
    error,
    validate: () => validate(value),
    reset,
    onChange: handleChange
  };
}
