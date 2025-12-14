import { Control, Controller, FieldValues } from "react-hook-form";
import { Pressable, TextInput, TextInputProps, View } from "react-native";
import { useTheme } from "../theme/useTheme";
import { Eye, EyeOff } from "lucide-react-native";
import { ComponentPropsWithRef, useState } from "react";

type PasswordInputProps = {
  control: Control<any>;
  hasError: boolean;
  ref: React.Ref<TextInput>;
};
function PasswordInput({
  control,
  hasError,
  ...props
}: PasswordInputProps & TextInputProps) {
  const { colors } = useTheme();
  const [showPassword, setShowPassword] = useState(false);
  return (
    <View>
      <Controller
        control={control}
        name="password"
        render={({ field }) => (
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: colors.background,
              borderWidth: 1,
              borderColor: hasError ? colors.destructive : colors.border,
              borderRadius: 8,
              paddingHorizontal: 12,
              marginBottom: hasError ? 8 : 16,
            }}
          >
            <TextInput
              value={field.value}
              onChangeText={field.onChange}
              secureTextEntry={!showPassword}
              returnKeyType="done"
              style={{
                flex: 1,
                color: colors["text-primary"],
                paddingVertical: 12,
              }}
              {...props}
            />
            <Pressable onPress={() => setShowPassword((v) => !v)}>
              {showPassword ? (
                <EyeOff color={colors["muted-foreground"]} size={16} />
              ) : (
                <Eye color={colors["muted-foreground"]} size={16} />
              )}
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

export default PasswordInput;
