import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft, Pencil } from "lucide-react";
import {
  desativarCliente,
  getCliente,
  reativarCliente,
} from "@/api/clientes";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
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

export function ClienteDetailPage() {
  const { id } = useParams<{ id: string }>();
  const queryClient = useQueryClient();
  const [confirmDesativar, setConfirmDesativar] = useState(false);

  const { data, isLoading, error } = useQuery({
    queryKey: ["clientes", id],
    queryFn: () => getCliente(id!),
    enabled: !!id,
  });

  const mutDes = useMutation({
    mutationFn: () => desativarCliente(id!),
    onSuccess: async () => {
      toast.success("Cliente desativado.");
      setConfirmDesativar(false);
      await queryClient.invalidateQueries({ queryKey: ["clientes"] });
      await queryClient.invalidateQueries({ queryKey: ["clientes", id] });
    },
    onError: (e) => toast.error(parseApiError(e).message),
  });

  const mutRe = useMutation({
    mutationFn: () => reativarCliente(id!),
    onSuccess: async () => {
      toast.success("Cliente reativado.");
      await queryClient.invalidateQueries({ queryKey: ["clientes"] });
      await queryClient.invalidateQueries({ queryKey: ["clientes", id] });
    },
    onError: (e) => toast.error(parseApiError(e).message),
  });

  if (!id) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-4">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/clientes">
            <ArrowLeft className="h-4 w-4" />
            Voltar
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">Cliente</h1>
          {isLoading && <p className="text-muted-foreground">A carregar…</p>}
          {error && (
            <p className="text-destructive">{parseApiError(error).message}</p>
          )}
        </div>
        {data && (
          <>
            <Button variant="outline" asChild>
              <Link to={`/clientes/${id}/editar`}>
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

      {data && (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="flex flex-wrap items-center gap-2">
                {data.nomeCompleto}
                <Badge variant={data.ativo ? "success" : "muted"}>
                  {data.ativo ? "Ativo" : "Inativo"}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <span className="text-muted-foreground">CPF</span>
                <p className="font-medium">{data.cpf}</p>
              </div>
              <div>
                <span className="text-muted-foreground">E-mail</span>
                <p className="font-medium">{data.email}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Telefone</span>
                <p className="font-medium">{data.telefone}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Criado em</span>
                <p className="font-medium">{new Date(data.criadoEm).toLocaleString("pt-PT")}</p>
              </div>
              {data.endereco && (
                <div className="sm:col-span-2">
                  <span className="text-muted-foreground">Morada</span>
                  <p className="font-medium">
                    {[data.endereco.logradouro, data.endereco.numero, data.endereco.bairro]
                      .filter(Boolean)
                      .join(", ")}
                    <br />
                    {[data.endereco.cidade, data.endereco.estado, data.endereco.cep]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Pets associados</CardTitle>
              <Button variant="outline" size="sm" asChild>
                <Link to={`/pets/novo?clienteId=${data.id}`}>Adicionar pet</Link>
              </Button>
            </CardHeader>
            <CardContent>
              {data.pets.length === 0 ? (
                <p className="text-sm text-muted-foreground">Sem pets registados.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Nome</TableHead>
                      <TableHead>Espécie</TableHead>
                      <TableHead>Idade</TableHead>
                      <TableHead className="text-right">Ações</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.pets.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell>{p.nome}</TableCell>
                        <TableCell>{p.especie}</TableCell>
                        <TableCell>{p.idadeAnos >= 0 ? `${p.idadeAnos} anos` : "—"}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="link" className="h-auto p-0" asChild>
                            <Link to={`/pets/${p.id}`}>Ver</Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </>
      )}

      <Dialog open={confirmDesativar} onOpenChange={setConfirmDesativar}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Desativar cliente?</DialogTitle>
            <DialogDescription>
              Só é permitido se não existirem pets ativos associados (regra do sistema).
            </DialogDescription>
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
