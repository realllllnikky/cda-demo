import React from 'react';

interface RoleAwareFieldProps {
  label: string;
  id: string;
  value: string | boolean;
  type?: string;
  placeholder?: string;
  readOnly?: boolean;
  disabled?: boolean;
  error?: string;
  visible?: boolean;
  help?: string;
  onChange: (value: string | boolean) => void;
}

export default function RoleAwareField({
  label,
  id,
  value,
  type = 'text',
  placeholder,
  readOnly,
  disabled,
  error,
  visible = true,
  help,
  onChange,
}: RoleAwareFieldProps) {
  if (!visible) {
    return null;
  }

  const sharedProps = {
    id,
    value: typeof value === 'boolean' ? undefined : value,
    placeholder,
    readOnly,
    disabled,
    className: `form-input ${error ? 'field-error' : ''}`,
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (type === 'checkbox') {
        onChange((event.target as HTMLInputElement).checked);
      } else {
        onChange(event.target.value);
      }
    },
  };

  return (
    <div className="form-group">
      <label htmlFor={id} className="form-label">
        {label}
      </label>
      {type === 'textarea' ? (
        <textarea {...sharedProps} rows={4} />
      ) : type === 'checkbox' ? (
        <div className="checkbox-field">
          <input {...sharedProps} type="checkbox" checked={Boolean(value)} />
          <span>{placeholder}</span>
        </div>
      ) : (
        <input {...sharedProps} type={type} />
      )}
      {help ? <div className="form-hint">{help}</div> : null}
      {error ? <div className="error-text">{error}</div> : null}
    </div>
  );
}
