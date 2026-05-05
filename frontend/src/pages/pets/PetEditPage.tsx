import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";
import { getPet, updatePet } from "@/api/pets";
import { petUpdateSchema, toPetUpdateRequest, type PetUpdateForm } from "@/schemas/pet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { parseApiError } from "@/lib/api-error";

export function PetEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: pet, isLoading } = useQuery({
    queryKey: ["pets", id],
    queryFn: () => getPet(id!),
    enabled: !!id,
  });

  const form = useForm<PetUpdateForm>({
    resolver: zodResolver(petUpdateSchema),
    values: pet
      ? {
          nome: pet.nome,
          pesoKg: (() => {
            if (pet.pesoKg === null || pet.pesoKg === undefined) return null;
            const n =
              typeof pet.pesoKg === "number" ? pet.pesoKg : parseFloat(String(pet.pesoKg));
            return Number.isFinite(n) ? n : null;
          })(),
          corPelagem: pet.corPelagem ?? "",
          racaId: pet.racaId ?? "",
        }
      : undefined,
    defaultValues: {
      nome: "",
      pesoKg: null,
      corPelagem: "",
      racaId: "",
    },
  });

  const mut = useMutation({
    mutationFn: (body: ReturnType<typeof toPetUpdateRequest>) => updatePet(id!, body),
    onSuccess: async (p) => {
      toast.success("Pet atualizado.");
      await queryClient.invalidateQueries({ queryKey: ["pets"] });
      await queryClient.invalidateQueries({ queryKey: ["pets", id] });
      navigate(`/pets/${p.id}`);
    },
    onError: (e) => toast.error(parseApiError(e).message),
  });

  function onSubmit(values: PetUpdateForm) {
    mut.mutate(toPetUpdateRequest(values));
  }

  if (!id) return null;

  return (
    <div className="flex h-[calc(100vh-8rem)] min-h-0 flex-col gap-4">
      <div className="z-30 rounded-xl border border-white/50 bg-white/95 px-3 py-3 shadow-sm backdrop-blur-sm">
        <Button variant="ghost" size="sm" asChild>
          <Link to={`/pets/${id}`}>
            <ArrowLeft className="h-4 w-4" />
            Voltar ao pet
          </Link>
        </Button>

        <div>
          <h1 className="text-3xl font-bold tracking-tight">Editar pet</h1>
          <p className="text-muted-foreground">
            Corpo da API: PetUpdateRequest (PUT /pets/:id) — sem clienteId nem espécie.
          </p>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto rounded-xl pr-1">
        {isLoading && <p className="text-muted-foreground">A carregar…</p>}

        {pet && (
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pb-3">
            <Card>
              <CardHeader>
                <CardTitle>Dados editáveis</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="nome">Nome</Label>
                  <Input id="nome" {...form.register("nome")} />
                  {form.formState.errors.nome && (
                    <p className="text-sm text-destructive">{form.formState.errors.nome.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="pesoKg">Peso (kg)</Label>
                  <Input id="pesoKg" type="number" step="0.01" {...form.register("pesoKg")} />
                  {form.formState.errors.pesoKg && (
                    <p className="text-sm text-destructive">
                      {String(form.formState.errors.pesoKg.message)}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="corPelagem">Cor da pelagem</Label>
                  <Input id="corPelagem" {...form.register("corPelagem")} />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="racaId">ID da raça (UUID opcional)</Label>
                  <Input id="racaId" {...form.register("racaId")} />
                </div>
              </CardContent>
            </Card>

            <div className="flex gap-3">
              <Button type="submit" disabled={mut.isPending}>
                {mut.isPending ? "A guardar…" : "Guardar"}
              </Button>
              <Button type="button" variant="outline" asChild>
                <Link to={`/pets/${id}`}>Cancelar</Link>
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
