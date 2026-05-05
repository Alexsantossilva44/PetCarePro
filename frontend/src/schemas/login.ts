import { z } from "zod";

/** Alinhado às mensagens do backend + política de produto (mín. 6 caracteres na senha) */
export const loginSchema = z.object({
  username: z.string().min(1, "Username é obrigatório"),
  password: z
    .string()
    .min(1, "Senha é obrigatória")
    .min(6, "A senha deve ter pelo menos 6 caracteres"),
});

export type LoginForm = z.infer<typeof loginSchema>;
