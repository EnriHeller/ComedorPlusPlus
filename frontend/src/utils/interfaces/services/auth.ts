/**
 * Interfaces para servicios de autenticación y gestión de sesiones
 */

export interface AuthFormData {
  email: string;
  password: string;

  repeatPassword?: string;
  nombre?: string;
  apellido?: string;
  edad?: string;
  genero?: string;
  domicilio?: string;
  foto?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface SignupRequest {
  username: string;
  surname: string;
  email: string;
  password: string;
  age?: number | null;
  gender?: string | null;
  address?: string | null;
  photo?: string | null;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
}

export interface AuthResponseWithRole extends AuthResponse {
  role: string;
  id: number;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface SignupResponse {
  success: boolean;
  message: string;
}
