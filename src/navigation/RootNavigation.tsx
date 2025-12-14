import React from "react";
import {
  DarkTheme,
  DefaultTheme,
  NavigationContainer,
} from "@react-navigation/native";
import { useAuth } from "../auth/useAuth";

import AuthStack from "./AuthStack";
import AppStack from "./AppStack";
import SplashScreen from "../screens/SplashScreen";
import { useTheme } from "../theme/useTheme";

export default function RootNavigation() {
  const { user, loading } = useAuth();
  const { isDark } = useTheme();

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer theme={isDark ? DarkTheme : DefaultTheme}>
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
