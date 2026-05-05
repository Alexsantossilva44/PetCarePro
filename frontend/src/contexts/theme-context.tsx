import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { AppThemeMode } from "@/theme";

const STORAGE_KEY = "petcarepro.theme-mode";

type ThemeContextValue = {
  mode: AppThemeMode;
  toggleMode: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getInitialMode(): AppThemeMode {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored === "classico" ? "classico" : "colorido";
}

export function ThemeModeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<AppThemeMode>(() => getInitialMode());

  const value = useMemo(
    () => ({
      mode,
      toggleMode: () => {
        setMode((prev) => {
          const next = prev === "colorido" ? "classico" : "colorido";
          localStorage.setItem(STORAGE_KEY, next);
          return next;
        });
      },
    }),
    [mode]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useThemeMode(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useThemeMode deve ser usado dentro de ThemeModeProvider");
  return ctx;
}
