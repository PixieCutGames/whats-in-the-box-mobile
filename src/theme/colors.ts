export const lightColors = {
  background: "#f8fafc",
  "background-surface": "#ffffff",
  "background-accent": "#eff6ff",

  foreground: "#0f172a",

  card: "#ffffff",
  "card-foreground": "#0f172a",

  popover: "#ffffff",
  "popover-foreground": "#0f172a",

  primary: "#3b82f6",
  "primary-foreground": "#ffffff",
  "primary-surface": "#eff6ff",

  secondary: "#f1f5f9",
  "secondary-foreground": "#0f172a",

  muted: "#f1f5f9",
  "muted-foreground": "#64748b",

  accent: "#eff6ff",
  "accent-foreground": "#0f172a",

  destructive: "#ef4444",
  "destructive-foreground": "#ffffff",

  success: "#22c55e",

  border: "#e2e8f0",
  "border-light": "#f1f5f9",

  input: "#e2e8f0",
  "input-background": "#ffffff",

  "text-primary": "#0f172a",
  "text-secondary": "#475569",
  "text-inverse": "#ffffff",

  error: "#ef4444",

  "toaster-border-success": "#c1f9b9",
  "toaster-background-success": "#ecf8ef",

  "toaster-border-error": "#fdcccc",
  "toaster-background-error": "#feeced",
};

export const darkColors = {
  background: "#0f172a",
  "background-surface": "#1e293b",
  "background-accent": "#1e3a8a",

  foreground: "#f8fafc",

  card: "#1e293b",
  "card-foreground": "#f8fafc",

  popover: "#1e293b",
  "popover-foreground": "#f8fafc",

  primary: "#3b82f6",
  "primary-foreground": "#f8fafc",
  "primary-surface": "#1e3a8a",

  secondary: "#334155",
  "secondary-foreground": "#f8fafc",

  muted: "#334155",
  "muted-foreground": "#94a3b8",

  accent: "#1e3a8a",
  "accent-foreground": "#f8fafc",

  destructive: "#f87171",
  "destructive-foreground": "#0f172a",

  success: "#22c55e",

  border: "#334155",
  "border-light": "#475569",

  input: "#334155",
  "input-background": "#1e293b",

  "text-primary": "#f8fafc",
  "text-secondary": "#cbd5e1",
  "text-inverse": "#0f172a",

  error: "#f87171",

  "toaster-border-success": "#c1f9b9",
  "toaster-background-success": "#ecf8ef",

  "toaster-border-error": "#fdcccc",
  "toaster-background-error": "#feeced",
};

export type ThemeColors = typeof lightColors;

export type ThemeMode = "light" | "dark" | "system";
