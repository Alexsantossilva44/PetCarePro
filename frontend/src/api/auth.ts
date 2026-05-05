import { api } from "@/api/client";
import type { LoginRequest, RegisterRequest, TokenResponse } from "@/api/types";

export async function login(body: LoginRequest): Promise<TokenResponse> {
  const { data } = await api.post<TokenResponse>("/auth/login", body);
  return data;
}

export async function register(body: RegisterRequest): Promise<TokenResponse> {
  const { data } = await api.post<TokenResponse>("/auth/register", body);
  return data;
}
