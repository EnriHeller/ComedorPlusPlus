import { z } from "zod";

import type {
  AuthResponse,
  AuthResponseWithRole,
  LoginRequest,
  SignupRequest,
} from "@/utils/interfaces/services/auth";

// Schemas de validación Zod
export const SignupRequestSchema = z.object({
  username: z.string().min(1, "Username must not be empty"),
  surname: z.string().min(1, "Surname must not be empty"),
  email: z.string().email("Must be a valid email"),
  age: z.number().nullable().optional(),
  gender: z.string().nullable().optional(),
  address: z.string().nullable().optional(),
  photo: z.string().nullable().optional(),
  password: z.string().min(1, "Password must not be empty"),
}) satisfies z.ZodType<SignupRequest>;

export const LoginRequestSchema = z.object({
  email: z.string().email("Must be a valid email"),
  password: z.string().min(1, "Password must not be empty"),
}) satisfies z.ZodType<LoginRequest>;

export const AuthResponseSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
}) satisfies z.ZodType<AuthResponse>;

export const AuthRoleSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
  role: z.string().min(1),
  id: z.number(),
}) satisfies z.ZodType<AuthResponseWithRole>;

// Re-exportar tipos (necesario para compatibilidad con algunos imports)
export type { AuthResponse, AuthResponseWithRole, LoginRequest, SignupRequest };
