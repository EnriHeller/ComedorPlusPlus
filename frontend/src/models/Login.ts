import { z } from "zod";

export const SignupRequestSchema = z.object({
  username: z.string().min(1, "Username must not be empty"),
  surname: z.string().min(1, "Surname must not be empty"),
  email: z.string().email("Must be a valid email"),
  age: z.number().min(1, "Age must be greater than 0"),
  gender: z.string().min(1, "Gender must not be empty"),
  address: z.string().min(1, "Address must not be empty"),
  photo: z.string(),
  password: z.string().min(1, "Password must not be empty"),
});

export type SignupRequest = z.infer<typeof SignupRequestSchema>;

export const LoginRequestSchema = z.object({
  email: z.string().email("Must be a valid email"),
  password: z.string().min(1, "Password must not be empty"),
});

export type LoginRequest = z.infer<typeof LoginRequestSchema>;

export const AuthResponseSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
});

export interface AuthResponseWithRole {
  accessToken: string;
  refreshToken: string;
  role: string;
  id: number;
}

export const AuthRoleSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
  role: z.string().min(1),
    id: z.number(),
});
