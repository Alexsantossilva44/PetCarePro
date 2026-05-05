import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { listPets } from "@/api/pets";
import { parseApiError } from "@/lib/api-error";
import { formatPetAge } from "@/lib/pet-age";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export function PetsListPage() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["pets"],
    queryFn: listPets,
  });

  return (
    <div className="space-y-6">
      <div className="sticky top-0 z-20 -mx-2 rounded-xl bg-white/75 px-2 py-2 backdrop-blur-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Pets</h1>
            <p className="text-muted-foreground">Animais registados e respetivos tutores.</p>
          </div>
          <Button asChild>
            <Link to="/pets/novo">
              <Plus className="h-4 w-4" />
              Novo pet
            </Link>
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Listagem</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading && <p className="text-sm text-muted-foreground">A carregar…</p>}
          {isError && <p className="text-sm text-destructive">{parseApiError(error).message}</p>}
          {!isLoading && !isError && data?.length === 0 && (
            <p className="text-sm text-muted-foreground">Ainda não há pets registados.</p>
          )}
          {!isLoading && data && data.length > 0 && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nome</TableHead>
                  <TableHead>Espécie</TableHead>
                  <TableHead>Idade</TableHead>
                  <TableHead>Tutor (ID)</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        <span>{p.nome}</span>
                        <Badge variant={p.filhote ? "secondary" : "muted"}>
                          {p.filhote ? "Filhote" : "Adulto"}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>{p.especie}</TableCell>
                    <TableCell>{formatPetAge(p.dataNascimento, p.idadeAnos)}</TableCell>
                    <TableCell className="font-mono text-xs">{p.clienteId}</TableCell>
                    <TableCell>
                      <Badge variant={p.ativo ? "success" : "muted"}>
                        {p.ativo ? "Ativo" : "Inativo"}
                      </Badge>
                    </TableCell>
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
    </div>
  );
}
