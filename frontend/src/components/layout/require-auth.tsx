import { Navigate, useLocation } from "react-router-dom";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/contexts/auth-context";

type IdleCallbackHandle = number;
type IdleCallback = (callback: () => void, options?: { timeout?: number }) => IdleCallbackHandle;
type CancelIdleCallback = (handle: IdleCallbackHandle) => void;

function prefetchPrivateRoutes() {
  void Promise.allSettled([
    import("@/components/layout/app-shell"),
    import("@/pages/DashboardPage"),
    import("@/pages/clientes/ClientesListPage"),
    import("@/pages/pets/PetsListPage"),
    import("@/pages/clientes/ClienteFormPage"),
    import("@/pages/pets/PetFormPage"),
  ]);
}

export function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  useEffect(() => {
    const runPrefetch = () => prefetchPrivateRoutes();
    const idleWindow = globalThis as unknown as Window & {
      requestIdleCallback?: IdleCallback;
      cancelIdleCallback?: CancelIdleCallback;
    };

    if (idleWindow.requestIdleCallback) {
      const idleCallbackId = idleWindow.requestIdleCallback(runPrefetch, { timeout: 1200 });
      return () => idleWindow.cancelIdleCallback?.(idleCallbackId);
    }

    const timeoutId = globalThis.setTimeout(runPrefetch, 300);
    return () => globalThis.clearTimeout(timeoutId);
  }, []);

  return <>{children}</>;
}
