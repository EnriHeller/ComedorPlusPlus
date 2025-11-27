import { useMutation } from "@tanstack/react-query";
import { jwtDecode } from "jwt-decode";

import { BASE_API_URL } from "@/config/app-query-client";
import { AuthResponseSchema } from "@/models/Login";
import { useToken } from "@/services/TokenContext";
import type {
  AuthResponseWithRole,
  LoginRequest,
  RefreshTokenRequest,
  SignupRequest,
  SignupResponse,
} from "@/utils/interfaces/services/auth";

export function useLogin() {
  const [, setToken] = useToken();

  return useMutation({
    mutationFn: async (req: LoginRequest) => {
      const tokens = await auth("POST", "/sessions", req);
      setToken({ state: "LOGGED_IN", tokens });
    },
  });
}

export function useRefresh() {
  const [tokenState, setToken] = useToken();

  return useMutation({
    mutationFn: async () => {
      if (tokenState.state !== "LOGGED_IN") {
        return;
      }

      try {
        const refreshToken = tokenState.tokens.refreshToken;
        const tokenPromise = auth("PUT", "/sessions", { refreshToken } satisfies RefreshTokenRequest);
        setToken({ state: "REFRESHING", tokenPromise });
        setToken({ state: "LOGGED_IN", tokens: await tokenPromise });
      } catch (err) {
        setToken({ state: "LOGGED_OUT" });
        throw err;
      }
    },
  });
}

export function useSignup() {
  // NO seteamos el token automáticamente
  return useMutation({
    mutationFn: async (req: SignupRequest): Promise<SignupResponse> => {
      const response = await fetch(BASE_API_URL + "/users", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(req),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed with status ${response.status}: ${errorText}`);
      }

      // El backend ahora retorna un mensaje de éxito, no tokens
      const result = await response.json();
      return { success: true, message: result.message };
    },
  });
}

async function auth(method: "PUT" | "POST", endpoint: string, data: object): Promise<AuthResponseWithRole> {
  const response = await fetch(BASE_API_URL + endpoint, {
    method,
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Failed with status ${response.status}: ${await response.text()}`);
  }

  const tokens = AuthResponseSchema.parse(await response.json());

  const decoded = jwtDecode<{ role: string; id: number }>(tokens.accessToken);

  return {
    ...tokens,
    role: decoded.role,
    id: decoded.id,
  };
}
