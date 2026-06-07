import React, { forwardRef } from 'react';
import BaseInput, { BaseInputProps } from './BaseInput';

export interface PasswordInputProps extends Omit<BaseInputProps, 'onChange'> {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  validate?: () => void;
}

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(({ validate, ...props }, ref) => {
  return (
    <BaseInput
      ref={ref}
      type="password"
      placeholder="Enter your password"
      onBlurValidate={validate}
      {...props}
    />
  );
});

PasswordInput.displayName = 'PasswordInput';
