import React, { forwardRef } from 'react';
import BaseInput, { BaseInputProps } from './BaseInput';

export interface PANInputProps extends Omit<BaseInputProps, 'onChange'> {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  validate?: () => void;
}

export const PANInput = forwardRef<HTMLInputElement, PANInputProps>(({ validate, ...props }, ref) => {
  return (
    <BaseInput
      ref={ref}
      maxLength={10}
      placeholder="ABCDE1234F"
      onBlurValidate={validate}
      {...props}
    />
  );
});

PANInput.displayName = 'PANInput';
