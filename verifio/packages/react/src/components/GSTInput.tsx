import React, { forwardRef } from 'react';
import BaseInput, { BaseInputProps } from './BaseInput';

export interface GSTInputProps extends Omit<BaseInputProps, 'onChange'> {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  validate?: () => void;
}

export const GSTInput = forwardRef<HTMLInputElement, GSTInputProps>(({ validate, ...props }, ref) => {
  return (
    <BaseInput
      ref={ref}
      maxLength={15}
      placeholder="22AAAAA0000A1Z5"
      onBlurValidate={validate}
      {...props}
    />
  );
});

GSTInput.displayName = 'GSTInput';
