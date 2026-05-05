import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

const AppShell = lazy(() =>
  import("@/components/layout/app-shell").then((module) => ({ default: module.AppShell }))
);
const GuestOnly = lazy(() =>
  import("@/components/layout/guest-only").then((module) => ({ default: module.GuestOnly }))
);
const RequireAuth = lazy(() =>
  import("@/components/layout/require-auth").then((module) => ({ default: module.RequireAuth }))
);
const LoginPage = lazy(() => import("@/pages/LoginPage").then((module) => ({ default: module.LoginPage })));
const RegisterPage = lazy(() =>
  import("@/pages/RegisterPage").then((module) => ({ default: module.RegisterPage }))
);
const DashboardPage = lazy(() =>
  import("@/pages/DashboardPage").then((module) => ({ default: module.DashboardPage }))
);
const ClientesListPage = lazy(() =>
  import("@/pages/clientes/ClientesListPage").then((module) => ({ default: module.ClientesListPage }))
);
const ClienteDetailPage = lazy(() =>
  import("@/pages/clientes/ClienteDetailPage").then((module) => ({ default: module.ClienteDetailPage }))
);
const ClienteFormPage = lazy(() =>
  import("@/pages/clientes/ClienteFormPage").then((module) => ({ default: module.ClienteFormPage }))
);
const PetsListPage = lazy(() =>
  import("@/pages/pets/PetsListPage").then((module) => ({ default: module.PetsListPage }))
);
const PetFormPage = lazy(() =>
  import("@/pages/pets/PetFormPage").then((module) => ({ default: module.PetFormPage }))
);
const PetDetailPage = lazy(() =>
  import("@/pages/pets/PetDetailPage").then((module) => ({ default: module.PetDetailPage }))
);
const PetEditPage = lazy(() =>
  import("@/pages/pets/PetEditPage").then((module) => ({ default: module.PetEditPage }))
);

function RouteFallback() {
  return (
    <div className="flex min-h-[220px] items-center justify-center text-sm text-muted-foreground">
      A carregar...
    </div>
  );
}

export default function App() {
  return (
    <Suspense fallback={<RouteFallback />}>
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
    </Suspense>
  );
}
