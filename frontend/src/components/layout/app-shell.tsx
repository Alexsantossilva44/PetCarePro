import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, LogOut, PawPrint, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";

const navLink =
  "flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent";

export function AppShell() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-muted/30">
      <aside className="flex w-60 flex-col border-r bg-card shadow-sm">
        <div className="flex h-16 items-center border-b px-4">
          <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <PawPrint className="h-7 w-7 text-primary" />
            <span>PetCarePro</span>
          </Link>
        </div>
        <nav className="flex flex-1 flex-col gap-1 p-3">
          <NavLink
            to="/"
            end
            data-testid="nav-dashboard"
            className={({ isActive }) => cn(navLink, isActive && "bg-accent text-accent-foreground")}
          >
            <LayoutDashboard className="h-4 w-4" />
            Painel
          </NavLink>
          <NavLink
            to="/clientes"
            data-testid="nav-clientes"
            className={({ isActive }) => cn(navLink, isActive && "bg-accent text-accent-foreground")}
          >
            <Users className="h-4 w-4" />
            Clientes
          </NavLink>
          <NavLink
            to="/pets"
            data-testid="nav-pets"
            className={({ isActive }) => cn(navLink, isActive && "bg-accent text-accent-foreground")}
          >
            <PawPrint className="h-4 w-4" />
            Pets
          </NavLink>
        </nav>
        <div className="border-t p-3">
          <Button
            variant="outline"
            className="w-full justify-start gap-2"
            type="button"
            onClick={() => {
              logout();
              navigate("/login", { replace: true });
            }}
          >
            <LogOut className="h-4 w-4" />
            Sair
          </Button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <div className="mx-auto max-w-6xl p-6 lg:p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
