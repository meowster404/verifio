import React, { forwardRef } from 'react';
import BaseInput, { BaseInputProps } from './BaseInput';

export interface AadhaarInputProps extends Omit<BaseInputProps, 'onChange'> {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  validate?: () => void;
}

export const AadhaarInput = forwardRef<HTMLInputElement, AadhaarInputProps>(({ validate, ...props }, ref) => {
  return (
    <BaseInput
      ref={ref}
      maxLength={14} // 12 digits + 2 spaces
      placeholder="1234 5678 9012"
      onBlurValidate={validate}
      {...props}
    />
  );
});

AadhaarInput.displayName = 'AadhaarInput';
