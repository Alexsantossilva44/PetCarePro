import { z } from "zod";

/** Formulário de cadastro — sem endpoint no backend atual; validação apenas cliente. */
export const registerSchema = z.object({
  nome: z.string().min(2, "O nome deve ter pelo menos 2 caracteres"),
  email: z.string().min(1, "E-mail é obrigatório").email("E-mail inválido"),
  senha: z
    .string()
    .min(1, "Senha é obrigatória")
    .min(6, "A senha deve ter pelo menos 6 caracteres"),
});

export type RegisterForm = z.infer<typeof registerSchema>;
