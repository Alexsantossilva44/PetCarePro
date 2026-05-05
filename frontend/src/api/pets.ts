import { api } from "@/api/client";
import type { PetRequest, PetResponse, PetUpdateRequest } from "@/api/types";

export async function listPets(): Promise<PetResponse[]> {
  const { data } = await api.get<PetResponse[]>("/pets");
  return data;
}

export async function listPetsByCliente(clienteId: string): Promise<PetResponse[]> {
  const { data } = await api.get<PetResponse[]>(`/pets/cliente/${clienteId}`);
  return data;
}

export async function getPet(id: string): Promise<PetResponse> {
  const { data } = await api.get<PetResponse>(`/pets/${id}`);
  return data;
}

export async function createPet(body: PetRequest): Promise<PetResponse> {
  const { data } = await api.post<PetResponse>("/pets", body);
  return data;
}

export async function updatePet(id: string, body: PetUpdateRequest): Promise<PetResponse> {
  const { data } = await api.put<PetResponse>(`/pets/${id}`, body);
  return data;
}

export async function desativarPet(id: string): Promise<void> {
  await api.patch(`/pets/${id}/desativar`);
}

export async function reativarPet(id: string): Promise<void> {
  await api.patch(`/pets/${id}/reativar`);
}
