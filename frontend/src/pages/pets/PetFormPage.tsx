import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { createPet } from "@/api/pets";
import { listClientes } from "@/api/clientes";
import { ESPECIES, SEXOS } from "@/api/types";
import { petCreateSchema, toPetRequest, type PetCreateForm } from "@/schemas/pet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { parseApiError } from "@/lib/api-error";

export function PetFormPage() {
  const [searchParams] = useSearchParams();
  const presetCliente = searchParams.get("clienteId") ?? "";
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: clientes } = useQuery({
    queryKey: ["clientes"],
    queryFn: listClientes,
  });

  const form = useForm<PetCreateForm>({
    resolver: zodResolver(petCreateSchema),
    defaultValues: {
      clienteId: presetCliente || "",
      nome: "",
      especie: "CACHORRO",
      sexo: "NAO_INFORMADO",
      dataNascimento: "",
      pesoKg: null,
      corPelagem: "",
      racaId: null,
    },
  });

  const mut = useMutation({
    mutationFn: (body: ReturnType<typeof toPetRequest>) => createPet(body),
    onSuccess: async (p) => {
      toast.success("Pet criado com sucesso.");
      await queryClient.invalidateQueries({ queryKey: ["pets"] });
      if (presetCliente) {
        await queryClient.invalidateQueries({ queryKey: ["clientes", presetCliente] });
      }
      navigate(`/pets/${p.id}`);
    },
    onError: (e) => toast.error(parseApiError(e).message),
  });

  function onSubmit(values: PetCreateForm) {
    mut.mutate(toPetRequest(values));
  }

  return (
    <div className="space-y-6">
      <div className="sticky top-0 z-20 -mx-2 rounded-xl bg-white/80 px-2 py-2 backdrop-blur-sm">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/pets">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
        </Button>

        <div>
          <h1 className="text-3xl font-bold tracking-tight">Novo pet</h1>
          <p className="text-muted-foreground">Corpo da API: PetRequest (POST /pets).</p>
        </div>
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Dados</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="clienteId">Cliente (tutor)</Label>
              <select
                id="clienteId"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                {...form.register("clienteId")}
              >
                <option value="">— Selecione —</option>
                {clientes?.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nomeCompleto}
                  </option>
                ))}
              </select>
              {form.formState.errors.clienteId && (
                <p className="text-sm text-destructive">{form.formState.errors.clienteId.message}</p>
              )}
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="nome">Nome do pet</Label>
              <Input id="nome" {...form.register("nome")} />
              {form.formState.errors.nome && (
                <p className="text-sm text-destructive">{form.formState.errors.nome.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="especie">Espécie</Label>
              <select
                id="especie"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                {...form.register("especie")}
              >
                {ESPECIES.map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="sexo">Sexo</Label>
              <select
                id="sexo"
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                {...form.register("sexo")}
              >
                {SEXOS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="dataNascimento">Data de nascimento</Label>
              <Input id="dataNascimento" type="date" {...form.register("dataNascimento")} />
              {form.formState.errors.dataNascimento && (
                <p className="text-sm text-destructive">
                  {form.formState.errors.dataNascimento.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="pesoKg">Peso (kg)</Label>
              <Input id="pesoKg" type="number" step="0.01" {...form.register("pesoKg")} />
              {form.formState.errors.pesoKg && (
                <p className="text-sm text-destructive">{String(form.formState.errors.pesoKg.message)}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="corPelagem">Cor da pelagem</Label>
              <Input id="corPelagem" {...form.register("corPelagem")} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="racaId">ID da raça (UUID opcional)</Label>
              <Input id="racaId" placeholder="deixe vazio se não aplicável" {...form.register("racaId")} />
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-3">
          <Button type="submit" disabled={mut.isPending}>
            {mut.isPending ? "A guardar…" : "Criar pet"}
          </Button>
          <Button type="button" variant="outline" asChild>
            <Link to="/pets">Cancelar</Link>
          </Button>
        </div>
      </form>
    </div>
  );
}
