import React from "react";
import { View, Text, Image } from "react-native";
import { useTheme } from "../theme/useTheme";

export default function AuthHeader() {
  const { colors, isDark } = useTheme();

  return (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Image
        source={require("../assets/images/Logo.png")} // replace with your actual logo
        style={{ width: 36, height: 36, marginRight: 8 }}
        resizeMode="contain"
      />
      <Text
        style={{
          color: colors["text-primary"],
          fontSize: 24,
          fontWeight: "600",
        }}
      >
        Whats in the box
      </Text>
    </View>
  );
}
