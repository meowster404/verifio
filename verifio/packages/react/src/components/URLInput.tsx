import React, { forwardRef } from 'react';
import BaseInput, { BaseInputProps } from './BaseInput';

export interface URLInputProps extends Omit<BaseInputProps, 'onChange'> {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  validate?: () => void;
}

export const URLInput = forwardRef<HTMLInputElement, URLInputProps>(({ validate, ...props }, ref) => {
  return (
    <BaseInput
      ref={ref}
      type="url"
      placeholder="https://example.com"
      onBlurValidate={validate}
      {...props}
    />
  );
});

URLInput.displayName = 'URLInput';
