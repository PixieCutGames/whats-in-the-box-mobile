import React, { useEffect } from "react";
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

import * as Linking from "expo-linking";

const linking = {
  prefixes: [process.env.EXPO_PUBLIC_FROTNEND_URL, "witb://"],
  config: {
    screens: {
      ResetPassword: "reset-password", // maps to /reset-password
      VerifyEmail: "verify-email", // maps to /verify-email
    },
  },
};

export default function RootNavigation() {
  const { user, loading } = useAuth();
  const { isDark } = useTheme();

  useEffect(() => {
    const handleDeepLink = (event: Linking.EventType) => {
      const parsed = Linking.parse(event.url);
      console.log("Deep link:", parsed);
      // parsed.queryParams.token available
    };

    const subscription = Linking.addEventListener("url", handleDeepLink);

    Linking.getInitialURL().then((url) => {
      if (url) handleDeepLink({ url });
    });

    return () => subscription.remove();
  }, []);

  if (loading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer
      linking={linking}
      theme={isDark ? DarkTheme : DefaultTheme}
    >
      {user ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
