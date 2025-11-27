/**
 * Interfaces para servicios de gestión de usuarios
 */

export interface UserData {
  username?: string;
  surname?: string;
  email?: string;
  photo?: string;
  age?: number;
  gender?: string;
  address?: string;
}

export interface UsersResponse {
  id: string;
  username: string;
  surname: string;
  role: string;
}
