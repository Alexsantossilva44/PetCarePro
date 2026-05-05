import { z } from "zod";
import type { PetRequest, PetUpdateRequest } from "@/api/types";

const especieEnum = z.enum([
  "CACHORRO",
  "GATO",
  "PASSARO",
  "REPTIL",
  "ROEDOR",
  "OUTRO",
]);
const sexoEnum = z.enum(["MACHO", "FEMEA", "NAO_INFORMADO"]);

const racaIdField = z.preprocess(
  (v) => (v === "" || v === undefined || v === null ? null : v),
  z.union([z.null(), z.string().uuid()])
);

export const petCreateSchema = z
  .object({
    clienteId: z.string().uuid("Cliente é obrigatório"),
    nome: z
      .string()
      .min(1, "Nome do pet é obrigatório")
      .max(100, "Nome deve ter no máximo 100 caracteres"),
    especie: especieEnum,
    sexo: sexoEnum.nullable(),
    dataNascimento: z.string().nullable(),
    pesoKg: z.preprocess((val) => {
      if (val === "" || val === undefined || val === null) return null;
      const n = typeof val === "number" ? val : Number(val);
      return Number.isFinite(n) ? n : null;
    }, z.union([z.null(), z.number().positive("Peso deve ser positivo").max(200, "Peso máximo é 200kg")])),
    corPelagem: z
      .string()
      .max(100, "Cor de pelagem deve ter no máximo 100 caracteres")
      .nullable()
      .optional(),
    racaId: racaIdField,
  })
  .superRefine((data, ctx) => {
    if (!data.dataNascimento?.trim()) return;
    const d = new Date(data.dataNascimento);
    if (d >= new Date()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Data de nascimento deve ser no passado",
        path: ["dataNascimento"],
      });
    }
  });

export type PetCreateForm = z.infer<typeof petCreateSchema>;

export function toPetRequest(values: PetCreateForm): PetRequest {
  let dataNascimento: string | null = values.dataNascimento?.trim() || null;
  if (dataNascimento === "") dataNascimento = null;

  return {
    clienteId: values.clienteId,
    nome: values.nome.trim(),
    especie: values.especie,
    sexo: values.sexo,
    dataNascimento,
    pesoKg: values.pesoKg ?? null,
    corPelagem: values.corPelagem?.trim() || null,
    racaId: values.racaId ?? null,
  };
}

export const petUpdateSchema = z.object({
  nome: z
    .string()
    .min(1, "Nome do pet é obrigatório")
    .max(100, "Nome deve ter no máximo 100 caracteres"),
  pesoKg: z.preprocess((val) => {
    if (val === "" || val === undefined || val === null) return null;
    const n = typeof val === "number" ? val : Number(val);
    return Number.isFinite(n) ? n : null;
  }, z.union([z.null(), z.number().positive("Peso deve ser positivo").max(200, "Peso máximo é 200kg")])),
  corPelagem: z
    .string()
    .max(100, "Cor de pelagem deve ter no máximo 100 caracteres")
    .nullable()
    .optional(),
  racaId: racaIdField,
});

export type PetUpdateForm = z.infer<typeof petUpdateSchema>;

export function toPetUpdateRequest(values: PetUpdateForm): PetUpdateRequest {
  return {
    nome: values.nome.trim(),
    pesoKg: values.pesoKg ?? null,
    corPelagem: values.corPelagem?.trim() || null,
    racaId: values.racaId ?? null,
  };
}
