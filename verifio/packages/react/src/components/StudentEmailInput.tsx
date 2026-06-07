import React, { forwardRef } from 'react';
import BaseInput, { BaseInputProps } from './BaseInput';

export interface StudentEmailInputProps extends Omit<BaseInputProps, 'onChange'> {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  validate?: () => void;
}

export const StudentEmailInput = forwardRef<HTMLInputElement, StudentEmailInputProps>(({ validate, ...props }, ref) => {
  return (
    <BaseInput
      ref={ref}
      type="email"
      placeholder="student@university.edu"
      onBlurValidate={validate}
      {...props}
    />
  );
});

StudentEmailInput.displayName = 'StudentEmailInput';
