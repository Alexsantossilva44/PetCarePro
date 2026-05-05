import { Link } from "react-router-dom";
import { PawPrint, Users } from "lucide-react";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="sticky top-0 z-20 -mx-2 rounded-xl bg-white/75 px-2 py-2 backdrop-blur-sm">
        <h1 className="text-3xl font-bold tracking-tight text-foreground/95">Painel</h1>
        <p className="text-muted-foreground">
          Gestão de tutores e animais — escolha um módulo para começar.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link to="/clientes">
          <Card className="group border-primary/10">
            <CardHeader>
              <Users className="mb-2 h-8 w-8 text-primary transition-transform group-hover:scale-105" />
              <CardTitle>Clientes</CardTitle>
              <CardDescription>Cadastrar e gerir tutores (CPF, contacto, morada).</CardDescription>
            </CardHeader>
          </Card>
        </Link>
        <Link to="/pets">
          <Card className="group border-primary/10">
            <CardHeader>
              <PawPrint className="mb-2 h-8 w-8 text-primary transition-transform group-hover:scale-105" />
              <CardTitle>Pets</CardTitle>
              <CardDescription>Registar animais e associar ao cliente.</CardDescription>
            </CardHeader>
          </Card>
        </Link>
      </div>
    </div>
  );
}
