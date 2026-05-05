import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { createCliente, getCliente, updateCliente } from "@/api/clientes";
import { clienteSchema, toClienteRequest, type ClienteFormValues } from "@/schemas/cliente";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { parseApiError } from "@/lib/api-error";

function defaultValues(loaded?: Awaited<ReturnType<typeof getCliente>>): ClienteFormValues {
  if (!loaded) {
    return {
      primeiroNome: "",
      sobrenome: "",
      cpf: "",
      email: "",
      telefone: "",
      includeEndereco: false,
      logradouro: "",
      numero: "",
      complemento: "",
      bairro: "",
      cidade: "",
      estado: "",
      cep: "",
    };
  }
  const e = loaded.endereco;
  const hasAddr = Boolean(e && (e.cidade || e.logradouro));
  return {
    primeiroNome: loaded.primeiroNome,
    sobrenome: loaded.sobrenome,
    cpf: loaded.cpf.replace(/\D/g, ""),
    email: loaded.email,
    telefone: loaded.telefone.replace(/\D/g, ""),
    includeEndereco: hasAddr,
    logradouro: e?.logradouro ?? "",
    numero: e?.numero ?? "",
    complemento: e?.complemento ?? "",
    bairro: e?.bairro ?? "",
    cidade: e?.cidade ?? "",
    estado: e?.estado ?? "",
    cep: e?.cep ?? "",
  };
}

export function ClienteFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: loaded, isLoading } = useQuery({
    queryKey: ["clientes", id],
    queryFn: () => getCliente(id!),
    enabled: isEdit && !!id,
  });

  const form = useForm<ClienteFormValues>({
    resolver: zodResolver(clienteSchema),
    values: isEdit && loaded ? defaultValues(loaded) : undefined,
    defaultValues: defaultValues(),
  });

  const mutCreate = useMutation({
    mutationFn: (body: ReturnType<typeof toClienteRequest>) => createCliente(body),
    onSuccess: async (c) => {
      toast.success("Cliente criado com sucesso.");
      await queryClient.invalidateQueries({ queryKey: ["clientes"] });
      navigate(`/clientes/${c.id}`);
    },
    onError: (e) => {
      toast.error(parseApiError(e).message);
      applyServerErrors(e);
    },
  });

  const mutUpdate = useMutation({
    mutationFn: (body: ReturnType<typeof toClienteRequest>) => updateCliente(id!, body),
    onSuccess: async (c) => {
      toast.success("Cliente atualizado com sucesso.");
      await queryClient.invalidateQueries({ queryKey: ["clientes"] });
      await queryClient.invalidateQueries({ queryKey: ["clientes", id] });
      navigate(`/clientes/${c.id}`);
    },
    onError: (e) => {
      toast.error(parseApiError(e).message);
      applyServerErrors(e);
    },
  });

  function applyServerErrors(e: unknown) {
    const { fieldErrors } = parseApiError(e);
    for (const [key, msg] of Object.entries(fieldErrors)) {
      const k = key as keyof ClienteFormValues;
      if (k in form.getValues()) {
        form.setError(k, { message: msg });
      }
    }
  }

  async function onSubmit(values: ClienteFormValues) {
    const body = toClienteRequest(values);
    if (isEdit) mutUpdate.mutate(body);
    else mutCreate.mutate(body);
  }

  const submitting = mutCreate.isPending || mutUpdate.isPending;

  return (
    <div className="flex h-[calc(100vh-8rem)] min-h-0 flex-col gap-4">
      <div className="z-30 rounded-xl border border-white/50 bg-white/95 px-3 py-3 shadow-sm backdrop-blur-sm">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/clientes">
            <ArrowLeft className="h-4 w-4" />
            Voltar à lista
          </Link>
        </Button>

        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {isEdit ? "Editar cliente" : "Novo cliente"}
          </h1>
          <p className="text-muted-foreground">
            Campos alinhados à API — CPF e telefone são validados no servidor.
          </p>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto rounded-xl pr-1">
        {isEdit && isLoading && <p className="text-muted-foreground">A carregar dados…</p>}

        {(!isEdit || loaded) && (
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pb-3">
            <Card>
              <CardHeader>
                <CardTitle>Dados principais</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-1">
                  <Label htmlFor="primeiroNome">Primeiro nome</Label>
                  <Input id="primeiroNome" {...form.register("primeiroNome")} />
                  {form.formState.errors.primeiroNome && (
                    <p className="text-sm text-destructive">{form.formState.errors.primeiroNome.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sobrenome">Sobrenome</Label>
                  <Input id="sobrenome" {...form.register("sobrenome")} />
                  {form.formState.errors.sobrenome && (
                    <p className="text-sm text-destructive">{form.formState.errors.sobrenome.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cpf">CPF</Label>
                  <Input id="cpf" placeholder="000.000.000-00" {...form.register("cpf")} />
                  {form.formState.errors.cpf && (
                    <p className="text-sm text-destructive">{form.formState.errors.cpf.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-mail</Label>
                  <Input id="email" type="email" {...form.register("email")} />
                  {form.formState.errors.email && (
                    <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
                  )}
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="telefone">Telefone (DDD)</Label>
                  <Input id="telefone" placeholder="11987654321" {...form.register("telefone")} />
                  {form.formState.errors.telefone && (
                    <p className="text-sm text-destructive">{form.formState.errors.telefone.message}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Morada (opcional)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <label className="flex cursor-pointer items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={form.watch("includeEndereco")}
                    onChange={(ev) => form.setValue("includeEndereco", ev.target.checked)}
                  />
                  Incluir morada neste registo
                </label>

                {form.watch("includeEndereco") && (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="logradouro">Logradouro</Label>
                      <Input id="logradouro" {...form.register("logradouro")} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="numero">Número</Label>
                      <Input id="numero" {...form.register("numero")} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="complemento">Complemento</Label>
                      <Input id="complemento" {...form.register("complemento")} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="bairro">Bairro</Label>
                      <Input id="bairro" {...form.register("bairro")} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cidade">Cidade</Label>
                      <Input id="cidade" {...form.register("cidade")} />
                      {form.formState.errors.cidade && (
                        <p className="text-sm text-destructive">{form.formState.errors.cidade.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="estado">Estado (UF)</Label>
                      <Input id="estado" maxLength={2} placeholder="SP" {...form.register("estado")} />
                      {form.formState.errors.estado && (
                        <p className="text-sm text-destructive">{form.formState.errors.estado.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cep">CEP</Label>
                      <Input id="cep" {...form.register("cep")} />
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button type="submit" disabled={submitting}>
                {submitting ? "A guardar…" : isEdit ? "Guardar alterações" : "Criar cliente"}
              </Button>
              <Button type="button" variant="outline" asChild>
                <Link to="/clientes">Cancelar</Link>
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
