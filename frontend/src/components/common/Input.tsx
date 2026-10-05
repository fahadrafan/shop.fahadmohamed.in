import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
  helperText?: string;
  'data-testid'?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  id,
  error,
  helperText,
  required,
  className = '',
  'data-testid': testId,
  ...props
}) => {
  return (
    <div className={`form-group ${className}`}>
      <label htmlFor={id} className="form-label">
        {label} {required && <span style={{ color: 'var(--danger)' }}>*</span>}
      </label>
      <input
        id={id}
        name={id}
        required={required}
        className="form-input"
        style={error ? { borderColor: 'var(--danger)' } : undefined}
        data-testid={testId || id}
        {...props}
      />
      {error && (
        <span className="form-error" role="alert" data-testid={`${id}-error`}>
          {error}
        </span>
      )}
      {!error && helperText && (
        <span style={{ fontSize: '12px', color: 'var(--text-dim)' }}>
          {helperText}
        </span>
      )}
    </div>
  );
};
