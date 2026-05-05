import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { PawPrint } from "lucide-react";
import { register as registerApi } from "@/api/auth";
import { registerSchema, type RegisterForm } from "@/schemas/register";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { parseApiError } from "@/lib/api-error";

export function RegisterPage() {
  const navigate = useNavigate();
  const form = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { nome: "", email: "", senha: "" },
  });

  const mut = useMutation({
    mutationFn: (values: RegisterForm) =>
      registerApi({
        nome: values.nome.trim(),
        email: values.email.trim().toLowerCase(),
        senha: values.senha,
      }),
    onSuccess: () => {
      toast.success("Conta criada com sucesso. Faça login para continuar.");
      navigate("/login", { replace: true });
    },
    onError: (e) => {
      const { message, fieldErrors } = parseApiError(e);
      if (fieldErrors.nome) form.setError("nome", { message: fieldErrors.nome });
      if (fieldErrors.email || fieldErrors.username) {
        form.setError("email", { message: fieldErrors.email ?? fieldErrors.username });
      }
      if (fieldErrors.senha || fieldErrors.password) {
        form.setError("senha", { message: fieldErrors.senha ?? fieldErrors.password });
      }
      toast.error(message);
    },
  });

  function onSubmit(values: RegisterForm) {
    mut.mutate(values);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-primary/10 via-background to-background p-4">
      <Card className="w-full max-w-md border-0 shadow-lg">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <PawPrint className="h-7 w-7 text-primary" />
          </div>
          <CardTitle className="text-2xl">Criar conta</CardTitle>
          <CardDescription>Nome completo, e-mail e senha para criar o acesso ao sistema.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="nome">Nome</Label>
              <Input id="nome" autoComplete="name" {...form.register("nome")} />
              {form.formState.errors.nome && (
                <p className="text-sm text-destructive">{form.formState.errors.nome.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" autoComplete="email" {...form.register("email")} />
              {form.formState.errors.email && (
                <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="senha">Senha</Label>
              <Input id="senha" type="password" autoComplete="new-password" {...form.register("senha")} />
              {form.formState.errors.senha && (
                <p className="text-sm text-destructive">{form.formState.errors.senha.message}</p>
              )}
            </div>
            <Button type="submit" className="w-full" disabled={mut.isPending}>
              {mut.isPending ? "A criar conta..." : "Registar"}
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Já tem conta?{" "}
              <Link to="/login" className="font-medium text-primary hover:underline">
                Entrar
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
