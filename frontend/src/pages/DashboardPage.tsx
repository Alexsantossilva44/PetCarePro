import { Link } from "react-router-dom";
import { PawPrint, Users } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Painel</h1>
        <p className="text-muted-foreground">
          Gestão de tutores e animais — escolha um módulo para começar.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link to="/clientes">
          <Card className="transition-shadow hover:shadow-md">
            <CardHeader>
              <Users className="mb-2 h-8 w-8 text-primary" />
              <CardTitle>Clientes</CardTitle>
              <CardDescription>Cadastrar e gerir tutores (CPF, contacto, morada).</CardDescription>
            </CardHeader>
          </Card>
        </Link>
        <Link to="/pets">
          <Card className="transition-shadow hover:shadow-md">
            <CardHeader>
              <PawPrint className="mb-2 h-8 w-8 text-primary" />
              <CardTitle>Pets</CardTitle>
              <CardDescription>Registar animais e associar ao cliente.</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  );
}
