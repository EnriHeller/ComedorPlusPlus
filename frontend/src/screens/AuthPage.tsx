import React, { useState } from "react";
import { useLocation } from "wouter";

import { AuthForm, AuthToggleSection, ErrorMessage } from "@/components/Auth";
import { useLogin, useSignup } from "@/services/authService";
import "@/styles/AuthPage.css";
import { compressImageToBase64 } from "@/utils/imageCompression";
import type { AuthFormData } from "@/utils/interfaces/services/auth";

const LOGIN_FIELDS = [
  { name: "email", type: "email", placeholder: "Correo electrónico", required: true },
  { name: "password", type: "password", placeholder: "Contraseña", required: true },
];

const SIGNUP_FIELDS = [
  { name: "nombre", type: "text", placeholder: "Nombre", required: true },
  { name: "apellido", type: "text", placeholder: "Apellido", required: true },
  { name: "email", type: "email", placeholder: "Correo electrónico", required: true },
  { name: "password", type: "password", placeholder: "Contraseña", required: true },
  { name: "repeatPassword", type: "password", placeholder: "Repetir contraseña", required: true },
  { name: "edad", type: "number", placeholder: "Edad", required: false },
  {
    name: "genero",
    type: "select",
    placeholder: "Género",
    required: false,
    options: [
      { label: "Seleccionar género", value: "" },
      { label: "Femenino", value: "FEMALE" },
      { label: "Masculino", value: "MALE" },
      { label: "Prefiero no decirlo", value: "OTHER" },
    ],
  },
  { name: "domicilio", type: "text", placeholder: "Domicilio", required: false },
  { name: "foto", type: "file", placeholder: "Foto de perfil (opcional)", required: false },
];

const INITIAL_FORM_DATA: AuthFormData = {
  email: "",
  password: "",
  repeatPassword: "",
  nombre: "",
  apellido: "",
  edad: "",
  genero: "",
  domicilio: "",
  foto: "",
};

export function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState<AuthFormData>(INITIAL_FORM_DATA);
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [formTouched, setFormTouched] = useState(false);
  const [, setLocation] = useLocation();

  const loginMutation = useLogin();
  const signupMutation = useSignup();

  const validateAllFields = (fieldsToValidate: typeof LOGIN_FIELDS | typeof SIGNUP_FIELDS) => {
    const errors: Record<string, string> = {};
    fieldsToValidate.forEach((field) => {
      if (
        field.required &&
        (!formData[field.name as keyof AuthFormData] ||
          String(formData[field.name as keyof AuthFormData]).trim() === "")
      ) {
        errors[field.name] = "Este campo es obligatorio";
      }
    });
    setFieldErrors(errors);
  };

  const handleInputFocus = () => {
    if (!formTouched) {
      setFormTouched(true);
      // Validar fields segun el formulario que haya tocado
      const fieldsToValidate = isSignUp ? SIGNUP_FIELDS : LOGIN_FIELDS;
      validateAllFields(fieldsToValidate);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    // limpio campo de error cuando arranca escribir el usuario
    if (fieldErrors[e.target.name]) {
      setFieldErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressedBase64 = await compressImageToBase64(file);
        setFormData((prev) => ({ ...prev, foto: compressedBase64 }));
      } catch (error) {
        console.error("Error al comprimir la imagen:", error);
        setErrorMessage("Error al procesar la imagen. Por favor, intenta con otra imagen.");
      }
    }
  };

  const resetForm = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrorMessage("");
    setFieldErrors({});
  };

  const validateSignupData = (data: AuthFormData) => {
    if (data.password !== data.repeatPassword) {
      return "Passwords do not match";
    }
    if (data.password.length < 6) {
      return "La contraseña debe tener al menos 6 caracteres";
    }
    const edad = data.edad ? parseInt(data.edad) : 0;
    if (edad < 18) {
      return "Debes ser mayor de 18 años para registrarte";
    }
    return null;
  };

  const transformSignupData = (data: AuthFormData) => ({
    username: data.nombre || "",
    surname: data.apellido || "",
    email: data.email,
    password: data.password,
    age: data.edad ? parseInt(data.edad) : 0,
    gender: data.genero || "",
    address: data.domicilio || "",
    photo: data.foto || "",
  });

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setFieldErrors({});

    // Validate required fields
    const errors: Record<string, string> = {};
    if (!formData.email || formData.email.trim() === "") {
      errors.email = "Este campo es obligatorio";
    }
    if (!formData.password || formData.password.trim() === "") {
      errors.password = "Este campo es obligatorio";
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    try {
      await loginMutation.mutateAsync({
        email: formData.email,
        password: formData.password,
      });
    } catch (error: any) {
      const errorMsg = error?.message || "";

      // Verificar si es un error 403 (cuenta no verificada)
      if (errorMsg.includes("403") || errorMsg.includes("Forbidden")) {
        setErrorMessage("Debes verificar tu email antes de iniciar sesión. Revisá tu casilla de correo.");
      } else if (errorMsg.includes("401") || errorMsg.includes("Unauthorized")) {
        setErrorMessage("Email o contraseña incorrectos. Por favor, verifica tus credenciales.");
      } else {
        setErrorMessage("Error al iniciar sesión. Por favor, intenta nuevamente.");
      }
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setFieldErrors({});

    // Validate required fields
    const errors: Record<string, string> = {};
    SIGNUP_FIELDS.forEach((field) => {
      if (
        field.required &&
        (!formData[field.name as keyof AuthFormData] ||
          String(formData[field.name as keyof AuthFormData]).trim() === "")
      ) {
        errors[field.name] = "Este campo es obligatorio";
      }
    });

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    const validationError = validateSignupData(formData);
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    try {
      await signupMutation.mutateAsync(transformSignupData(formData));
      // Redirigir a la página de éxito después del registro
      setLocation("/registration-success");
    } catch (error: any) {
      const errorMsg = error?.message || "";
      if (errorMsg.includes("409") || errorMsg.includes("duplicate") || errorMsg.includes("already exists")) {
        setErrorMessage("El email o nombre de usuario ya está registrado. Por favor, usa otro.");
      } else {
        setErrorMessage("Error al registrarse. Por favor, intenta nuevamente.");
      }
    }
  };

  const toggleForm = () => {
    setIsSignUp((prev) => !prev);
    setFormTouched(false);
    resetForm();
  };

  return (
    <main className="auth-main">
      <div className="auth-container">
        <AuthToggleSection
          title="¿Ya tenés una cuenta?"
          buttonText="Inicia Sesión"
          isButtonVisible={isSignUp}
          isLogoVisible={isSignUp}
          isTitleVisible={isSignUp}
          onToggle={toggleForm}
        />

        <AuthToggleSection
          title="¿No tenés cuenta todavía?"
          buttonText="Registrate"
          isButtonVisible={!isSignUp}
          isLogoVisible={!isSignUp}
          isTitleVisible={!isSignUp}
          onToggle={toggleForm}
        />
      </div>

      <div className={`auth-slider ${isSignUp ? "signup-active" : "signin-active"}`}>
        <AuthForm
          className="signin"
          title="Inicia Sesión"
          fields={LOGIN_FIELDS}
          formData={formData}
          onInputChange={handleInputChange}
          onInputFocus={handleInputFocus}
          onSubmit={handleLogin}
          submitText={loginMutation.isPending ? "Iniciando..." : "Iniciar Sesión"}
          isLoading={loginMutation.isPending}
          showForgotPassword={true}
          fieldErrors={fieldErrors}
        />

        <AuthForm
          className="signup"
          title="Registrate"
          fields={SIGNUP_FIELDS}
          formData={formData}
          onInputChange={handleInputChange}
          onInputFocus={handleInputFocus}
          onFileChange={handleFileChange}
          onSubmit={handleSignup}
          submitText={signupMutation.isPending ? "Registrando..." : "Registrarse"}
          isLoading={signupMutation.isPending}
          fieldErrors={fieldErrors}
        />
      </div>

      <ErrorMessage message={errorMessage} />
    </main>
  );
}
