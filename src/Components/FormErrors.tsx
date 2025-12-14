import React from "react";
import { View, Text } from "react-native";
import { useTheme } from "../theme/useTheme";
import { AlertCircleIcon } from "lucide-react-native";

type Props = {
  title: string;
  message: string;
};
export default function FormErrors({ title, message }: Props) {
  const { colors, isDark } = useTheme();

  return (
    <View
      style={{
        backgroundColor: isDark
          ? "rgba(239,68,68,0.10)"
          : "rgba(239,68,68,0.05)",
        borderLeftWidth: 4,
        borderLeftColor: colors.destructive,
        borderRadius: 8,
        padding: 12,
        marginBottom: 12,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "flex-start", gap: 12 }}>
        {/* ICON */}
        <View
          style={{
            width: 24,
            height: 24,
            borderRadius: 12,
            backgroundColor: isDark
              ? "rgba(239,68,68,0.15)"
              : "rgba(239,68,68,0.10)",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <AlertCircleIcon width={14} height={14} stroke={colors.destructive} />
        </View>

        {/* TEXTS */}
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: colors.destructive,
              fontWeight: "600",
              fontSize: 14,
              marginBottom: 2,
            }}
          >
            {title}
          </Text>

          <Text
            style={{
              color: isDark ? "rgba(248,113,113,0.80)" : "rgba(239,68,68,0.80)",
              fontSize: 14,
            }}
          >
            {message}
          </Text>
        </View>
      </View>
    </View>
  );
}
