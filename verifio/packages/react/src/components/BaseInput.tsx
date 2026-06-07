import React, { InputHTMLAttributes, forwardRef } from 'react';

export interface BaseInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string | null;
  onBlurValidate?: () => void;
  containerClassName?: string;
  errorClassName?: string;
}

const BaseInput = forwardRef<HTMLInputElement, BaseInputProps>(({
  value,
  onChange,
  error,
  onBlurValidate,
  className,
  containerClassName,
  errorClassName,
  ...props
}, ref) => {
  const wrapperStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  };

  const inputStyle: React.CSSProperties = {
    padding: '0.5rem 0.75rem',
    border: `1px solid ${error ? '#ef4444' : '#d1d5db'}`,
    borderRadius: '0.375rem',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
  };

  const errorTextStyle: React.CSSProperties = {
    color: '#ef4444',
    fontSize: '0.875rem',
  };

  return (
    <div className={containerClassName || ''} style={wrapperStyle}>
      <input
        ref={ref}
        type="text"
        className={className || ''}
        style={inputStyle}
        value={value}
        onChange={onChange}
        onBlur={onBlurValidate}
        {...props}
      />
      {error && <span className={errorClassName || ''} style={errorTextStyle}>{error}</span>}
    </div>
  );
});

BaseInput.displayName = 'BaseInput';
export default BaseInput;
