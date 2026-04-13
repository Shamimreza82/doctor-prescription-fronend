"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

import { login } from "../services/auth.api";
import type {
  LoginFormErrors,
  LoginPayload,
  LoginResponse,
} from "../types/auth.types";
import {
  hasLoginErrors,
  storeAuthTokens,
  validateLoginPayload,
} from "../utils/auth.helper";

type UseLoginOptions = {
  redirectTo?: string;
  onSuccess?: (response: LoginResponse) => void;
};

const initialPayload: LoginPayload = {
  email: "",
  password: "",
};

export function useLogin(options: UseLoginOptions = {}) {
  const router = useRouter();
  const [payload, setPayload] = useState<LoginPayload>(initialPayload);
  const [errors, setErrors] = useState<LoginFormErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  function updateField<Key extends keyof LoginPayload>(
    key: Key,
    value: LoginPayload[Key]
  ) {
    setPayload((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
    setSubmitError(null);
  }

  async function handleLogin() {
    const validationErrors = validateLoginPayload(payload);
    setErrors(validationErrors);
    setSubmitError(null);

    if (hasLoginErrors(validationErrors)) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await login({
        email: payload.email.trim(),
        password: payload.password,
      });

      storeAuthTokens(response.accessToken, response.refreshToken);
      options.onSuccess?.(response);
      router.push(options.redirectTo ?? "/");
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Unable to login. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return {
    payload,
    errors,
    submitError,
    isLoading,
    updateField,
    handleLogin,
  };
}
