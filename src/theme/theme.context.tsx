import React, { createContext, useState, useEffect } from "react";
import { Appearance, ColorSchemeName } from "react-native";
import { darkColors, lightColors, ThemeColors, ThemeMode } from "./colors";
import { saveTheme, loadTheme } from "./theme.storage";

type ThemeContextType = {
  mode: ThemeMode;
  colors: ThemeColors;
  isDark: boolean;
  setMode: (mode: ThemeMode) => void; // switch light/dark/system
};

export const ThemeContext = createContext<ThemeContextType>({
  mode: "system",
  colors: lightColors,
  isDark: false,
  setMode: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const systemScheme: ColorSchemeName = Appearance.getColorScheme() ?? "light";

  const [mode, setModeState] = useState<ThemeMode>("system");
  const [isDark, setIsDark] = useState(systemScheme === "dark");

  const colors = isDark ? darkColors : lightColors;

  async function setMode(newMode: ThemeMode) {
    setModeState(newMode);
    await saveTheme(newMode);
  }

  useEffect(() => {
    (async () => {
      const stored = await loadTheme();
      if (stored) {
        setModeState(stored);
      }
    })();
  }, []);

  useEffect(() => {
    const scheme = Appearance.getColorScheme();
    if (mode === "system") {
      setIsDark(scheme === "dark");
    } else {
      setIsDark(mode === "dark");
    }
  }, [mode]);

  return (
    <ThemeContext.Provider value={{ mode, colors, isDark, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
}
