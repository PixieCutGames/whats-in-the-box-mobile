import AsyncStorage from "@react-native-async-storage/async-storage";

const THEME_KEY = "witb_theme";

export async function saveTheme(mode: string) {
  await AsyncStorage.setItem(THEME_KEY, mode);
}

export async function loadTheme(): Promise<"light" | "dark" | "system" | null> {
  const value = await AsyncStorage.getItem(THEME_KEY);
  return value as any;
}
