import React, { useState } from 'react';
import { useLogin, useSignup } from '@/services/UserServices';
import { AuthToggleSection, AuthForm, ErrorMessage } from '@/components/Auth';
import '@/styles/AuthPage.css';

interface AuthFormData {
  // Login fields
  email: string;
  password: string;
  
  // Signup additional fields
  repeatPassword?: string;
  nombre?: string;
  apellido?: string;
  edad?: string;
  genero?: string;
  domicilio?: string;
  foto?: string;
}

export function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState<AuthFormData>({
    email: '',
    password: '',
    repeatPassword: '',
    nombre: '',
    apellido: '',
    edad: '',
    genero: '',
    domicilio: '',
    foto: ''
  });
  const [errorMessage, setErrorMessage] = useState('');

  const loginMutation = useLogin();
  const signupMutation = useSignup();

  // Configuración de campos de formulario
  const loginFields = [
    { name: 'email', type: 'email', placeholder: 'Correo electrónico', required: true },
    { name: 'password', type: 'password', placeholder: 'Contraseña', required: true }
  ];

  const signupFields = [
    { name: 'nombre', type: 'text', placeholder: 'Nombre', required: true },
    { name: 'apellido', type: 'text', placeholder: 'Apellido', required: true },
    { name: 'email', type: 'email', placeholder: 'Correo electrónico', required: true },
    { name: 'password', type: 'password', placeholder: 'Contraseña', required: true },
    { name: 'repeatPassword', type: 'password', placeholder: 'Repetir contraseña', required: true },
    { name: 'edad', type: 'number', placeholder: 'Edad', required: false },
    { name: 'genero', type: 'text', placeholder: 'Género', required: false },
    { name: 'domicilio', type: 'text', placeholder: 'Domicilio', required: false },
    { name: 'foto', type: 'url', placeholder: 'URL de foto (opcional)', required: false }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    
    try {
      await loginMutation.mutateAsync({
        email: formData.email,
        password: formData.password
      });
      // Redirect will be handled by token context
    } catch (error) {
      setErrorMessage('Login failed. Please check your credentials.');
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (formData.password !== formData.repeatPassword) {
      setErrorMessage('Passwords do not match');
      return;
    }

    try {
      const signupData = {
        username: formData.nombre || '',
        surname: formData.apellido || '',
        email: formData.email,
        password: formData.password,
        age: formData.edad ? parseInt(formData.edad) : 0,
        gender: formData.genero || '',
        address: formData.domicilio || '',
        photo: formData.foto || ''
      };
      console.log('FormData before sending:', formData);
      console.log('SignupData being sent:', signupData);
      await signupMutation.mutateAsync(signupData);
      // Redirect will be handled by token context
    } catch (error) {
      setErrorMessage('Signup failed. Please try again.');
    }
  };

  const toggleForm = () => {
    setIsSignUp(!isSignUp);
    setFormData({
      email: '',
      password: '',
      repeatPassword: '',
      nombre: '',
      apellido: '',
      edad: '',
      genero: '',
      domicilio: '',
      foto: ''
    });
    setErrorMessage('');
  };

  return (
    <main className="auth-main">
      {/* Contenedor de botones toggle */}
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

      {/* Slider principal con los formularios */}
      <div className={`auth-slider ${isSignUp ? 'signup-active' : 'signin-active'}`}>
        <AuthForm
          className="signin"
          title="Inicia Sesión"
          fields={loginFields}
          formData={formData}
          onInputChange={handleInputChange}
          onSubmit={handleLogin}
          submitText={loginMutation.isPending ? 'Iniciando...' : 'Iniciar Sesión'}
          isLoading={loginMutation.isPending}
          showForgotPassword={true}
        />

        <AuthForm
          className="signup"
          title="Registrate"
          fields={signupFields}
          formData={formData}
          onInputChange={handleInputChange}
          onSubmit={handleSignup}
          submitText={signupMutation.isPending ? 'Registrando...' : 'Registrarse'}
          isLoading={signupMutation.isPending}
        />
      </div>
      
      <ErrorMessage message={errorMessage} />
    </main>
  );
}
