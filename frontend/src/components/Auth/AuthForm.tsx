import { useLocation } from "wouter";

import { AuthFormProps } from "@/utils/interfaces/components/components.ts";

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
          ) : (
            <input
              key={field.name}
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              value={formData[field.name] || ""}
              onChange={onInputChange}
              required={field.required}
            />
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
