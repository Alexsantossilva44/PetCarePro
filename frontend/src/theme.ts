import { createTheme } from "@mui/material/styles";

export type AppThemeMode = "colorido" | "classico";

function createAppTheme(mode: AppThemeMode) {
  const isColorful = mode === "colorido";

  return createTheme({
    palette: {
      mode: "light",
      primary: isColorful
        ? {
            main: "#7c3aed",
            light: "#a78bfa",
            dark: "#5b21b6",
            contrastText: "#ffffff",
          }
        : {
            main: "#2563eb",
            light: "#60a5fa",
            dark: "#1d4ed8",
            contrastText: "#ffffff",
          },
      secondary: {
        main: isColorful ? "#06b6d4" : "#0ea5e9",
      },
      success: {
        main: "#16a34a",
      },
      warning: {
        main: "#f59e0b",
      },
      info: {
        main: "#0ea5e9",
      },
      background: {
        default: isColorful ? "#f7f5ff" : "#f4f7fb",
        paper: "#ffffff",
      },
      text: {
        primary: "#0f172a",
        secondary: "#475569",
      },
      error: {
        main: "#dc2626",
      },
    },
  shape: {
    borderRadius: 12,
  },
  typography: {
    fontFamily: [
      "Inter",
      "Segoe UI",
      "Roboto",
      "-apple-system",
      "BlinkMacSystemFont",
      "Helvetica Neue",
      "Arial",
      "sans-serif",
    ].join(","),
    h1: { fontWeight: 700 },
    h2: { fontWeight: 700 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 700 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundImage: isColorful
            ? "radial-gradient(circle at top right, rgba(124, 58, 237, 0.14), transparent 38%), radial-gradient(circle at bottom left, rgba(6, 182, 212, 0.12), transparent 32%)"
            : "radial-gradient(circle at top right, rgba(37, 99, 235, 0.08), transparent 40%)",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: 10,
          paddingLeft: 16,
          paddingRight: 16,
          transition: "all 180ms ease",
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: "rgba(255,255,255,0.9)",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: isColorful
            ? "0 4px 12px rgba(91, 33, 182, 0.12), 0 12px 28px rgba(6, 182, 212, 0.08)"
            : "0 1px 3px rgba(15, 23, 42, 0.08), 0 8px 24px rgba(15, 23, 42, 0.06)",
        },
      },
    },
  },
  });
}

export const appThemes: Record<AppThemeMode, ReturnType<typeof createTheme>> = {
  colorido: createAppTheme("colorido"),
  classico: createAppTheme("classico"),
};
