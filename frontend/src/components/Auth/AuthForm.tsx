import { useState } from "react";
import { useLocation } from "wouter";

import { AuthFormProps } from "@/utils/interfaces/components/components.ts";

export function AuthForm({
  title,
  fields,
  formData,
  onInputChange,
  onInputFocus,
  onSubmit,
  submitText,
  isLoading = false,
  className = "",
  showForgotPassword = false,
  onFileChange,
  fieldErrors = {},
}: AuthFormProps) {
  const [, setLocation] = useLocation();
  const [fileName, setFileName] = useState<string>("");

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
    }
    if (onFileChange) {
      onFileChange(e);
    }
  };

  return (
    <div className={`auth-form-container ${className}`}>
      <h2 className="auth-form-title">{title}</h2>
      <form onSubmit={onSubmit}>
        {fields.map((field) =>
          field.type === "select" ? (
            <select
              key={field.name}
              name={field.name}
              value={formData[field.name] || ""}
              onChange={(e) => onInputChange(e as any)}
              required={field.required}
            >
              {field.options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : field.type === "file" ? (
            <div key={field.name} className="file-input-wrapper">
              <input
                type="file"
                name={field.name}
                accept="image/*"
                onChange={handleFileInputChange}
                required={field.required}
                id={`file-${field.name}`}
                style={{ display: "none" }}
              />
              <label htmlFor={`file-${field.name}`} className="file-input-label">
                <span className="file-input-text">{fileName || field.placeholder}</span>
                <span className="file-input-button">Buscar imagen</span>
              </label>
            </div>
          ) : (
            <div key={field.name} className="input-wrapper">
              <input
                type={field.type}
                name={field.name}
                placeholder={field.required ? `${field.placeholder} *` : field.placeholder}
                value={formData[field.name] || ""}
                onChange={onInputChange}
                onFocus={onInputFocus}
                required={field.required}
                className={fieldErrors[field.name] ? "error" : ""}
                min={field.type === "number" ? "0" : undefined}
              />
            </div>
          ),
        )}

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
