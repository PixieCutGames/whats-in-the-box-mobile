import { Pressable, Text, View } from "react-native";
import { useTheme } from "../../theme/useTheme";

type ToggleTagsProps = {
  toggleState: "login" | "register";
  setToggleState: (state: "login" | "register") => void;
};
function ToggleTags({ toggleState, setToggleState }: ToggleTagsProps) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        flexDirection: "row",
        backgroundColor: colors.muted,
        borderRadius: 8,
        padding: 4,
        marginBottom: 25,
      }}
    >
      <Pressable
        onPress={() => setToggleState("login")}
        style={{
          flex: 1,
          paddingVertical: 10,
          alignItems: "center",
          backgroundColor:
            toggleState === "login" ? colors.card : "transparent",
          borderRadius: 6,
        }}
      >
        <Text
          style={{
            color: colors.foreground,
            fontWeight: toggleState === "login" ? "600" : "400",
          }}
        >
          Login
        </Text>
      </Pressable>

      <Pressable
        onPress={() => setToggleState("register")}
        style={{
          flex: 1,
          paddingVertical: 10,
          alignItems: "center",
          backgroundColor:
            toggleState === "register" ? colors.card : "transparent",
          borderRadius: 6,
        }}
      >
        <Text
          style={{
            color: colors.foreground,
            fontWeight: toggleState === "register" ? "600" : "400",
          }}
        >
          Register
        </Text>
      </Pressable>
    </View>
  );
}

export default ToggleTags;
