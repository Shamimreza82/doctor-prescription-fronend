import type {
  AuthErrorResponse,
  LoginPayload,
  LoginResponse,
} from "../types/auth.types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";

function buildApiUrl(path: string) {
  if (!API_BASE_URL) {
    return path;
  }

  return `${API_BASE_URL.replace(/\/$/, "")}${path}`;
}

async function parseError(response: Response) {
  const fallbackMessage = "Unable to login. Please try again.";

  try {
    const data = (await response.json()) as AuthErrorResponse;
    return data.message ?? fallbackMessage;
  } catch {
    return fallbackMessage;
  }
}



export async function login(payload: LoginPayload): Promise<LoginResponse> {
  const response = await fetch(buildApiUrl("/auth/login"), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(await parseError(response));
  }

  return response.json() as Promise<LoginResponse>;
}
