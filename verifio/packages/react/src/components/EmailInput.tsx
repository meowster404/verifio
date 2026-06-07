import React, { forwardRef } from 'react';
import BaseInput, { BaseInputProps } from './BaseInput';

export interface EmailInputProps extends Omit<BaseInputProps, 'onChange'> {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  validate?: () => void;
}

export const EmailInput = forwardRef<HTMLInputElement, EmailInputProps>(({ validate, ...props }, ref) => {
  return (
    <BaseInput
      ref={ref}
      type="email"
      placeholder="example@domain.com"
      onBlurValidate={validate}
      {...props}
    />
  );
});

EmailInput.displayName = 'EmailInput';
