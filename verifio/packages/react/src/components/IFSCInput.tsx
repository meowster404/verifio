import React, { forwardRef } from 'react';
import BaseInput, { BaseInputProps } from './BaseInput';

export interface IFSCInputProps extends Omit<BaseInputProps, 'onChange'> {
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  validate?: () => void;
}

export const IFSCInput = forwardRef<HTMLInputElement, IFSCInputProps>(({ validate, ...props }, ref) => {
  return (
    <BaseInput
      ref={ref}
      maxLength={11}
      placeholder="SBIN0001234"
      onBlurValidate={validate}
      {...props}
    />
  );
});

IFSCInput.displayName = 'IFSCInput';
