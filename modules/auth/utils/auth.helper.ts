import type { LoginFormErrors, LoginPayload } from "../types/auth.types";
import { z } from "zod";

export const AUTH_ACCESS_TOKEN_KEY = "doctor_prescription_access_token";
export const AUTH_REFRESH_TOKEN_KEY = "doctor_prescription_refresh_token";

const loginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

export function validateLoginPayload(payload: LoginPayload): LoginFormErrors {
  const result = loginSchema.safeParse(payload);

  if (result.success) {
    return {};
  }

  const fieldErrors = result.error.flatten().fieldErrors;

  return {
    email: fieldErrors.email?.[0],
    password: fieldErrors.password?.[0],
  };
}

export function hasLoginErrors(errors: LoginFormErrors) {
  return Object.values(errors).some(Boolean);
}

export function storeAuthTokens(accessToken: string, refreshToken?: string) {
  window.localStorage.setItem(AUTH_ACCESS_TOKEN_KEY, accessToken);

  if (refreshToken) {
    window.localStorage.setItem(AUTH_REFRESH_TOKEN_KEY, refreshToken);
  }
}

export function clearAuthTokens() {
  window.localStorage.removeItem(AUTH_ACCESS_TOKEN_KEY);
  window.localStorage.removeItem(AUTH_REFRESH_TOKEN_KEY);
}
