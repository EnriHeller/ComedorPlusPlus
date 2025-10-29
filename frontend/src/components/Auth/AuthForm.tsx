import React from "react";
import { useLocation } from "wouter";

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
  showForgotPassword?: boolean;
}

export function AuthForm({
  title,
  fields,
  formData,
  onInputChange,
  onSubmit,
  submitText,
  isLoading = false,
  className = "",
  showForgotPassword = false,
}: AuthFormProps) {
  const [, setLocation] = useLocation();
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
            value={formData[field.name] || ""}
            onChange={onInputChange}
            required={field.required}
          />
        ))}

        <div className="auth-form-actions">
          <button type="submit" disabled={isLoading} className="auth-submit-btn">
            {submitText}
          </button>

          {showForgotPassword && (
            <button
              type="button"
              onClick={() => setLocation("/forgot-password")}
              className="forgot-password-link"
              style={{ background: "none", border: "none", cursor: "pointer" }}
            >
              ¿Olvidaste tu contraseña?
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
