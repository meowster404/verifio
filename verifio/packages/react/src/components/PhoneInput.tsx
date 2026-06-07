import React, { forwardRef } from 'react';
import BaseInput, { BaseInputProps } from './BaseInput';

export interface PhoneInputProps extends Omit<BaseInputProps, 'onChange'> {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  validate?: () => void;
}

export const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(({ validate, ...props }, ref) => {
  return (
    <BaseInput
      ref={ref}
      type="tel"
      placeholder="+91 9876543210"
      onBlurValidate={validate}
      {...props}
    />
  );
});

PhoneInput.displayName = 'PhoneInput';
