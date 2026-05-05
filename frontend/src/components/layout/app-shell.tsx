import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { LayoutDashboard, LogOut, PawPrint, User, Users } from "lucide-react";
import Paper from "@mui/material/Paper";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/auth-context";
import { useThemeMode } from "@/contexts/theme-context";

export function AppShell() {
  const { logout, userName } = useAuth();
  const { mode } = useThemeMode();
  const location = useLocation();
  const navigate = useNavigate();
  const isTransparentPage =
    location.pathname === "/" || location.pathname === "/clientes" || location.pathname === "/pets";

  return (
    <div
      className="flex h-screen overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          mode === "colorido"
            ? "linear-gradient(rgba(15, 23, 42, 0.38), rgba(15, 23, 42, 0.38)), url('https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1800&q=80')"
            : "linear-gradient(rgba(241, 245, 249, 0.86), rgba(241, 245, 249, 0.86)), url('https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1800&q=80')",
      }}
    >
      <Paper
        elevation={0}
        className="sticky top-3 m-3 flex h-[calc(100vh-1.5rem)] w-64 shrink-0 flex-col rounded-2xl border border-solid border-[hsl(var(--border))] bg-card/92"
      >
        <div className="flex h-16 items-center border-b border-solid border-[hsl(var(--border))] px-4">
          <Link to="/" className="flex items-center gap-2 font-semibold tracking-tight text-foreground/95">
            <PawPrint className="h-7 w-7 text-primary" />
            <span>PetCarePro</span>
          </Link>
        </div>
        <List className="flex-1 p-2">
          <ListItem disablePadding>
            <NavLink to="/" end data-testid="nav-dashboard" className="w-full no-underline">
              {({ isActive }) => (
                <ListItemButton selected={isActive} className="rounded-xl">
                  <ListItemIcon className="min-w-9">
                    <LayoutDashboard className="h-4 w-4" />
                  </ListItemIcon>
                  <ListItemText primary="Painel" />
                </ListItemButton>
              )}
            </NavLink>
          </ListItem>
          <ListItem disablePadding>
            <NavLink to="/clientes" data-testid="nav-clientes" className="w-full no-underline">
              {({ isActive }) => (
                <ListItemButton selected={isActive} className="rounded-xl">
                  <ListItemIcon className="min-w-9">
                    <Users className="h-4 w-4" />
                  </ListItemIcon>
                  <ListItemText primary="Clientes" />
                </ListItemButton>
              )}
            </NavLink>
          </ListItem>
          <ListItem disablePadding>
            <NavLink to="/pets" data-testid="nav-pets" className="w-full no-underline">
              {({ isActive }) => (
                <ListItemButton selected={isActive} className="rounded-xl">
                  <ListItemIcon className="min-w-9">
                    <PawPrint className="h-4 w-4" />
                  </ListItemIcon>
                  <ListItemText primary="Pets" />
                </ListItemButton>
              )}
            </NavLink>
          </ListItem>
        </List>
        <Divider />
        <div className="space-y-2 p-3">
          <Button
            variant="outline"
            className="w-full cursor-default justify-start gap-2 border-primary/30 bg-primary/10 text-foreground opacity-100"
            type="button"
          >
            <User className="h-4 w-4" />
            {userName ?? "Utilizador"}
          </Button>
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
      </Paper>
      <main className="flex-1 overflow-y-auto py-3 pr-3">
        <Box
          component="div"
          className={
            isTransparentPage
              ? "mx-auto max-w-6xl bg-transparent p-6 lg:p-10"
              : "mx-auto max-w-6xl rounded-2xl border border-solid border-white/40 bg-white/90 p-6 shadow-sm backdrop-blur-sm lg:p-10"
          }
        >
          <Outlet />
        </Box>
      </main>
    </div>
  );
}
