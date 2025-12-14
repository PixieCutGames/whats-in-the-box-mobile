import {
  ActivityIndicator,
  Pressable,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { EyeOff, Eye } from "lucide-react-native";
import { useTheme } from "../../theme/useTheme";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useRef, useState } from "react";
import GoogleLogo from "../../assets/svg/GoogleLogo";
import { useAuth } from "../../auth/useAuth";
import PasswordInput from "../../Components/PasswordInput";
import FormErrors from "../../Components/FormErrors";

type LoginFormFields = {
  email: string;
  password: string;
};

const schema = z.object({
  email: z.email("Enter a valid email address!").nonempty("Email is required!"),
  password: z.string().nonempty("Password is required!"),
});

type LoginFormProps = {
  navigation: any;
  scrollToInput: (ref: React.RefObject<TextInput | null>) => void;
};
function LoginForm({ navigation, scrollToInput }: LoginFormProps) {
  const { colors } = useTheme();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormFields>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginFormFields) => {
    try {
      setSubmitError(null);
      setLoading(true);
      await login(values.email, values.password);
    } catch (err: any) {
      console.log(err);

      setSubmitError(err?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };
  return (
    <View
      style={{
        backgroundColor: colors.card,
        padding: 20,
        borderRadius: 12,
      }}
    >
      <Text
        style={{
          fontSize: 20,
          fontWeight: "600",
          color: colors["text-primary"],
          marginBottom: 6,
        }}
      >
        Welcome back
      </Text>
      <Text
        style={{
          color: colors["text-primary"],
          opacity: 0.7,
          marginBottom: 20,
        }}
      >
        Enter your credentials to access your files
      </Text>

      {submitError && (
        <FormErrors
          title="Authentication Failed"
          message="Wrong username or password"
        />
      )}

      {/* EMAIL */}
      <Text style={{ color: colors["text-primary"], marginBottom: 8 }}>
        Email
      </Text>
      <Controller
        control={control}
        name="email"
        render={({ field }) => (
          <TextInput
            ref={emailRef}
            onFocus={() => scrollToInput(emailRef)}
            value={field.value}
            onChangeText={field.onChange}
            autoCapitalize="none"
            keyboardType="email-address"
            style={{
              color: colors["text-primary"],
              backgroundColor: colors.background,
              borderWidth: 1,
              borderColor: errors.email ? colors.destructive : colors.border,
              borderRadius: 8,
              padding: 12,
              marginBottom: errors.email ? 8 : 16,
            }}
            onSubmitEditing={() => passwordRef.current?.focus()}
            submitBehavior="submit"
          />
        )}
      />
      {errors.email && (
        <Text style={{ color: colors.destructive, marginBottom: 16 }}>
          {errors.email.message}
        </Text>
      )}

      {/* PASSWORD */}
      <Text style={{ color: colors["text-primary"], marginBottom: 8 }}>
        Password
      </Text>
      <PasswordInput
        control={control}
        hasError={!!errors.password}
        ref={passwordRef}
        onFocus={() => scrollToInput(passwordRef)}
        onSubmitEditing={handleSubmit(onSubmit)}
      />
      {errors.password && (
        <Text style={{ color: colors.destructive, marginBottom: 16 }}>
          {errors.password.message}
        </Text>
      )}

      {/* Forgot */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          marginBottom: 16,
        }}
      >
        <Pressable onPress={() => navigation.navigate("ForgotPassword")}>
          <Text style={{ color: colors.primary }}>Forgot password?</Text>
        </Pressable>
      </View>

      {/* Submit Button */}
      <TouchableOpacity
        onPress={handleSubmit(onSubmit)}
        disabled={loading}
        style={{
          backgroundColor: colors.primary,
          paddingVertical: 14,
          borderRadius: 8,
          alignItems: "center",
          opacity: loading ? 0.5 : 1,
        }}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text
            style={{
              color: colors["primary-foreground"],
              fontSize: 16,
              fontWeight: "600",
            }}
          >
            Sign In
          </Text>
        )}
      </TouchableOpacity>

      {/* Divider */}
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginVertical: 16,
        }}
      >
        <View
          style={{
            flex: 1,
            height: 1,
            backgroundColor: colors.border,
          }}
        />
        <Text
          style={{
            marginHorizontal: 10,
            color: colors["text-primary"],
            opacity: 0.6,
          }}
        >
          or continue with
        </Text>
        <View
          style={{
            flex: 1,
            height: 1,
            backgroundColor: colors.border,
          }}
        />
      </View>

      {/* Google Login Button */}
      <TouchableOpacity
        style={{
          borderWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.background,
          paddingVertical: 12,
          borderRadius: 8,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
        }}
      >
        <GoogleLogo width={16} height={15} />
        <Text
          style={{
            fontSize: 16,
            fontWeight: 500,
            color: colors.foreground,
          }}
        >
          Google
        </Text>
      </TouchableOpacity>
    </View>
  );
}

export default LoginForm;
