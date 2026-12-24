import { NativeStackNavigationProp } from "@react-navigation/native-stack";

export type RootStackParamList = {
  Home: undefined;
  Auth: { state?: "login" | "register" };
  Verification: { email: string; prevPath?: string };
};

export type HomeScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Home" // The current screen's name
>;

export type AuthScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Auth" // The current screen's name
>;

export type VerificationScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Verification" // The current screen's name
>;
