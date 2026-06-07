import React, { forwardRef } from 'react';
import BaseInput, { BaseInputProps } from './BaseInput';

export interface PincodeInputProps extends Omit<BaseInputProps, 'onChange'> {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  validate?: () => void;
}

export const PincodeInput = forwardRef<HTMLInputElement, PincodeInputProps>(({ validate, ...props }, ref) => {
  return (
    <BaseInput
      ref={ref}
      maxLength={6}
      placeholder="110001"
      type="text"
      inputMode="numeric"
      onBlurValidate={validate}
      {...props}
    />
  );
});

PincodeInput.displayName = 'PincodeInput';
