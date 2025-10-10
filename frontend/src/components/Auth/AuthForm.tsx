import React from 'react';

interface AuthFormField {
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
}

interface AuthFormProps {
  title: string;
  fields: AuthFormField[];
  formData: Record<string, any>;
  onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
  submitText: string;
  isLoading?: boolean;
  className?: string;
}

export function AuthForm({
  title,
  fields,
  formData,
  onInputChange,
  onSubmit,
  submitText,
  isLoading = false,
  className = ''
}: AuthFormProps) {
  return (
    <div className={`auth-form-container ${className}`}>
      <h2 className="auth-form-title">{title}</h2>
      <form onSubmit={onSubmit}>
        {fields.map((field) => (
          <input
            key={field.name}
            type={field.type}
            name={field.name}
            placeholder={field.placeholder}
            value={formData[field.name] || ''}
            onChange={onInputChange}
            required={field.required}
          />
        ))}
        <button 
          type="submit" 
          disabled={isLoading}
          className="auth-submit-btn"
        >
          {submitText}
        </button>
      </form>
    </div>
  );
}
