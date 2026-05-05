import { z } from "zod";
import type { ClienteRequest } from "@/api/types";

const cpfRegex = /^[0-9]{3}\.?[0-9]{3}\.?[0-9]{3}-?[0-9]{2}$/;

export const clienteSchema = z
  .object({
    primeiroNome: z
      .string()
      .min(1, "Primeiro nome é obrigatório")
      .min(2, "Primeiro nome deve ter entre 2 e 100 caracteres")
      .max(100, "Primeiro nome deve ter entre 2 e 100 caracteres"),
    sobrenome: z
      .string()
      .min(1, "Sobrenome é obrigatório")
      .min(2, "Sobrenome deve ter entre 2 e 150 caracteres")
      .max(150, "Sobrenome deve ter entre 2 e 150 caracteres"),
    cpf: z
      .string()
      .min(1, "CPF é obrigatório")
      .regex(cpfRegex, "CPF inválido"),
    email: z.string().min(1, "E-mail é obrigatório").email("E-mail inválido"),
    telefone: z
      .string()
      .min(1, "Telefone é obrigatório")
      .refine((v) => {
        const d = v.replace(/\D/g, "");
        return d.length >= 10 && d.length <= 11;
      }, "Telefone inválido"),
    includeEndereco: z.boolean(),
    logradouro: z.string().optional(),
    numero: z.string().optional(),
    complemento: z.string().optional(),
    bairro: z.string().optional(),
    cidade: z.string().optional(),
    estado: z.string().optional(),
    cep: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (!data.includeEndereco) return;
    if (!data.cidade?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Cidade é obrigatória",
        path: ["cidade"],
      });
    }
    if (!data.estado?.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Estado é obrigatório",
        path: ["estado"],
      });
    } else if (data.estado.trim().length !== 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Estado deve ter 2 caracteres",
        path: ["estado"],
      });
    }
  });

export type ClienteFormValues = z.infer<typeof clienteSchema>;

export function toClienteRequest(values: ClienteFormValues): ClienteRequest {
  if (!values.includeEndereco) {
    return {
      primeiroNome: values.primeiroNome.trim(),
      sobrenome: values.sobrenome.trim(),
      cpf: values.cpf.trim(),
      email: values.email.trim(),
      telefone: values.telefone.trim(),
      endereco: null,
    };
  }
  return {
    primeiroNome: values.primeiroNome.trim(),
    sobrenome: values.sobrenome.trim(),
    cpf: values.cpf.trim(),
    email: values.email.trim(),
    telefone: values.telefone.trim(),
    endereco: {
      logradouro: values.logradouro?.trim() || null,
      numero: values.numero?.trim() || null,
      complemento: values.complemento?.trim() || null,
      bairro: values.bairro?.trim() || null,
      cidade: values.cidade!.trim(),
      estado: values.estado!.trim().toUpperCase(),
      cep: values.cep?.trim() || null,
    },
  };
}
