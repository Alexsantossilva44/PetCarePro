import axios, { type InternalAxiosRequestConfig } from "axios";
import { parseApiError } from "@/lib/api-error";

const TOKEN_KEY = "petcarepro_access_token";

function baseUrl(): string {
  const env = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") ?? "";
  return env ? `${env}/api/v1` : "/api/v1";
}

export const api = axios.create({
  baseURL: baseUrl(),
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  timeout: 60_000,
});

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null): void {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const t = getStoredToken();
  if (t) {
    config.headers.Authorization = `Bearer ${t}`;
  }
  return config;
});

/** Para uso em hooks — extrai mensagem amigável */
export function getErrorMessage(error: unknown): string {
  return parseApiError(error).message;
}

export { TOKEN_KEY };
