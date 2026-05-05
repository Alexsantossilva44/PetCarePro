import { api } from "@/api/client";
import type { ClienteRequest, ClienteResponse } from "@/api/types";

export async function listClientes(): Promise<ClienteResponse[]> {
  const { data } = await api.get<ClienteResponse[]>("/clientes");
  return data;
}

export async function getCliente(id: string): Promise<ClienteResponse> {
  const { data } = await api.get<ClienteResponse>(`/clientes/${id}`);
  return data;
}

export async function createCliente(body: ClienteRequest): Promise<ClienteResponse> {
  const { data } = await api.post<ClienteResponse>("/clientes", body);
  return data;
}

export async function updateCliente(
  id: string,
  body: ClienteRequest
): Promise<ClienteResponse> {
  const { data } = await api.put<ClienteResponse>(`/clientes/${id}`, body);
  return data;
}

export async function desativarCliente(id: string): Promise<void> {
  await api.patch(`/clientes/${id}/desativar`);
}

export async function reativarCliente(id: string): Promise<void> {
  await api.patch(`/clientes/${id}/reativar`);
}
