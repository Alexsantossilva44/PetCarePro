import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "@/components/layout/app-shell";
import { GuestOnly } from "@/components/layout/guest-only";
import { RequireAuth } from "@/components/layout/require-auth";
import { LoginPage } from "@/pages/LoginPage";
import { RegisterPage } from "@/pages/RegisterPage";
import { DashboardPage } from "@/pages/DashboardPage";
import { ClientesListPage } from "@/pages/clientes/ClientesListPage";
import { ClienteDetailPage } from "@/pages/clientes/ClienteDetailPage";
import { ClienteFormPage } from "@/pages/clientes/ClienteFormPage";
import { PetsListPage } from "@/pages/pets/PetsListPage";
import { PetFormPage } from "@/pages/pets/PetFormPage";
import { PetDetailPage } from "@/pages/pets/PetDetailPage";
import { PetEditPage } from "@/pages/pets/PetEditPage";

export default function App() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <GuestOnly>
            <LoginPage />
          </GuestOnly>
        }
      />
      <Route
        path="/cadastro"
        element={
          <GuestOnly>
            <RegisterPage />
          </GuestOnly>
        }
      />

      <Route
        element={
          <RequireAuth>
            <AppShell />
          </RequireAuth>
        }
      >
        <Route path="/" element={<DashboardPage />} />
        <Route path="/clientes" element={<ClientesListPage />} />
        <Route path="/clientes/novo" element={<ClienteFormPage />} />
        <Route path="/clientes/:id" element={<ClienteDetailPage />} />
        <Route path="/clientes/:id/editar" element={<ClienteFormPage />} />
        <Route path="/pets" element={<PetsListPage />} />
        <Route path="/pets/novo" element={<PetFormPage />} />
        <Route path="/pets/:id" element={<PetDetailPage />} />
        <Route path="/pets/:id/editar" element={<PetEditPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
