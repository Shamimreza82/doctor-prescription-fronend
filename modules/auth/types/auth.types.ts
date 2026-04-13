export type LoginPayload = {
  email: string;
  password: string;
};

export type AuthUser = {
  id: string;
  name?: string;
  email: string;
  role?: string;
};

export type LoginResponse = {
  accessToken: string;
  refreshToken?: string;
  user: AuthUser;
};

export type AuthErrorResponse = {
  message?: string;
  errors?: Record<string, string[]>;
};

export type LoginFormErrors = Partial<Record<keyof LoginPayload, string>>;
