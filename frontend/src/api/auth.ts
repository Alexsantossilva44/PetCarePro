import { api } from "@/api/client";
import type { LoginRequest, TokenResponse } from "@/api/types";

export async function login(body: LoginRequest): Promise<TokenResponse> {
  const { data } = await api.post<TokenResponse>("/auth/login", body);
  return data;
}
