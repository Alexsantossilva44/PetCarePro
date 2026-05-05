import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Pencil } from "lucide-react";
import { desativarPet, getPet, reativarPet } from "@/api/pets";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";
import { parseApiError } from "@/lib/api-error";
import { formatPetAge } from "@/lib/pet-age";
import { formatDatePt } from "@/lib/date-format";

export function PetDetailPage() {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  const [confirmDesativar, setConfirmDesativar] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ["pets", id],
    queryFn: () => getPet(id!),
    enabled: !!id,
  });

  const mutDes = useMutation({
    mutationFn: () => desativarPet(id!),
    onSuccess: async () => {
      toast.success("Pet desativado.");
      setConfirmDesativar(false);
      await queryClient.invalidateQueries({ queryKey: ["pets"] });
      await queryClient.invalidateQueries({ queryKey: ["pets", id] });
    },
    onError: (e) => toast.error(parseApiError(e).message),
  });

  const mutRe = useMutation({
    mutationFn: () => reativarPet(id!),
    onSuccess: async () => {
      toast.success("Pet reativado.");
      await queryClient.invalidateQueries({ queryKey: ["pets"] });
      await queryClient.invalidateQueries({ queryKey: ["pets", id] });
    },
    onError: (e) => toast.error(parseApiError(e).message),
  });

  if (!id) return null;

  return (
    <div className="space-y-6">
      <div className="sticky top-0 z-20 -mx-2 rounded-xl bg-white/80 px-2 py-2 backdrop-blur-sm">
        <div className="flex flex-wrap items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link to="/pets">
              <ArrowLeft className="h-4 w-4" />
              Voltar
            </Link>
          </Button>
          <div className="flex-1">
            <h1 className="text-3xl font-bold tracking-tight">Pet</h1>
            {isLoading && <p className="text-muted-foreground">A carregar…</p>}
            {error && <p className="text-destructive">{parseApiError(error).message}</p>}
          </div>
          {data && (
            <>
              <Button variant="outline" asChild>
                <Link to={`/pets/${id}/editar`}>
                  <Pencil className="h-4 w-4" />
                  Editar
                </Link>
              </Button>
              {data.ativo ? (
                <Button variant="destructive" type="button" onClick={() => setConfirmDesativar(true)}>
                  Desativar
                </Button>
              ) : (
                <Button type="button" onClick={() => mutRe.mutate()}>
                  Reativar
                </Button>
              )}
            </>
          )}
        </div>
      </div>

      {data && (
        <Card>
          <CardHeader>
            <CardTitle className="flex flex-wrap items-center gap-2">
              {data.nome}
              <Badge variant={data.ativo ? "success" : "muted"}>
                {data.ativo ? "Ativo" : "Inativo"}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <span className="text-muted-foreground">Espécie / sexo</span>
              <p className="font-medium">
                {data.especie} · {data.sexo}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground">Cliente (ID)</span>
              <p className="font-mono text-xs">{data.clienteId}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Data nascimento</span>
              <p className="font-medium">
                {formatDatePt(data.dataNascimento)}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground">Idade</span>
              <p className="font-medium">
                {formatPetAge(data.dataNascimento, data.idadeAnos)}
                {data.filhote ? " (filhote)" : ""}
              </p>
            </div>
            <div>
              <span className="text-muted-foreground">Peso</span>
              <p className="font-medium">{data.pesoFormatado ?? data.pesoKg ?? "—"}</p>
            </div>
            <div>
              <span className="text-muted-foreground">Cor da pelagem</span>
              <p className="font-medium">{data.corPelagem ?? "—"}</p>
            </div>
            <div className="sm:col-span-2">
              <Button variant="link" className="h-auto p-0" asChild>
                <Link to={`/clientes/${data.clienteId}`}>Ver cliente tutor</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      <Dialog open={confirmDesativar} onOpenChange={setConfirmDesativar}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Desativar pet?</DialogTitle>
            <DialogDescription>O pet deixará de aparecer como ativo nas operações.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" type="button" onClick={() => setConfirmDesativar(false)}>
              Cancelar
            </Button>
            <Button
              variant="destructive"
              type="button"
              disabled={mutDes.isPending}
              onClick={() => mutDes.mutate()}
            >
              Desativar
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
