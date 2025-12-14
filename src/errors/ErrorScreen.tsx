import React from "react";
import { View, Text, Button } from "react-native";
import { useTheme } from "../theme/useTheme";

type Props = {
  onReset: () => void;
  error: Error | null;
};

export default function ErrorScreen({ onReset, error }: Props) {
  const { colors } = useTheme();

  //   TODO: add error screen design
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <Text
        style={{
          color: colors["text-primary"],
          fontSize: 20,
          marginBottom: 20,
        }}
      >
        Something went wrong
      </Text>

      <Text style={{ color: colors["text-secondary"], marginBottom: 30 }}>
        {error?.message}
      </Text>

      <Button title="Restart app" onPress={onReset} />
    </View>
  );
}
