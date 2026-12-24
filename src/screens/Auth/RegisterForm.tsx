import {
  ActivityIndicator,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import z from "zod";
import { useTheme } from "../../theme/useTheme";
import { useAuth } from "../../auth/useAuth";
import { useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import FormErrors from "../../Components/FormErrors";
import PasswordInput from "../../Components/PasswordInput";
import GoogleLogo from "../../assets/svg/GoogleLogo";
import { useNavigation } from "@react-navigation/native";
import { AuthScreenNavigationProp } from "../../types/shared";

type RegisterFormFields = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const schema = z
  .object({
    name: z.string().nonempty("Your name is required!"),
    email: z
      .email("Enter a valid email address!")
      .nonempty("Email is required!"),
    password: z
      .string()
      .min(8, "Password must be 8 charactes atleast!")
      .nonempty("Password is required!"),
    confirmPassword: z.string().nonempty("Password is required!"),
  })
  .superRefine(({ confirmPassword, password }, ctx) => {
    if (confirmPassword !== password) {
      ctx.addIssue({
        code: "custom",
        message: "Passwords must match!",
        path: ["confirmPassword"],
      });
    }
  });

type RegisterFormProps = {
  scrollToInput: (ref: React.RefObject<TextInput | null>) => void;
};
function RegisterForm({ scrollToInput }: RegisterFormProps) {
  const { colors } = useTheme();
  const { registerUser } = useAuth();

  const navigation = useNavigation<AuthScreenNavigationProp>();

  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const nameRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const confirmPasswordRef = useRef<TextInput>(null);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormFields>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async ({ name, email, password }: RegisterFormFields) => {
    try {
      setSubmitError(null);
      setLoading(true);
      await registerUser(name, email, password);

      navigation.navigate("Verification", {
        email,
        prevPath: "Register",
      });
    } catch (err: any) {
      setSubmitError(err?.response?.data?.message || "Registeration failed");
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
        Create an account
      </Text>
      <Text
        style={{
          color: colors["text-primary"],
          opacity: 0.7,
          marginBottom: 20,
        }}
      >
        Start sharing files securely in minutes
      </Text>

      {submitError && (
        <FormErrors title="Registeration Failed" message={submitError} />
      )}

      {/* NAMe */}
      <Text style={{ color: colors["text-primary"], marginBottom: 8 }}>
        Name
      </Text>
      <Controller
        control={control}
        name="name"
        render={({ field }) => (
          <TextInput
            ref={nameRef}
            onFocus={() => scrollToInput(nameRef)}
            value={field.value}
            onChangeText={field.onChange}
            autoCapitalize="none"
            keyboardType="default"
            style={{
              color: colors["text-primary"],
              backgroundColor: colors.background,
              borderWidth: 1,
              borderColor: errors.name ? colors.destructive : colors.border,
              borderRadius: 8,
              padding: 12,
              marginBottom: errors.name ? 8 : 16,
            }}
            onSubmitEditing={() => emailRef.current?.focus()}
            submitBehavior="submit"
          />
        )}
      />
      {errors.name && (
        <Text style={{ color: colors.destructive, marginBottom: 16 }}>
          {errors.name.message}
        </Text>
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
        name="password"
        control={control}
        hasError={!!errors.password}
        ref={passwordRef}
        onSubmitEditing={() => confirmPasswordRef.current?.focus()}
        submitBehavior="submit"
      />
      {errors.password && (
        <Text style={{ color: colors.destructive, marginBottom: 16 }}>
          {errors.password.message}
        </Text>
      )}

      {/* PASSWORD */}
      <Text style={{ color: colors["text-primary"], marginBottom: 8 }}>
        Confirm password
      </Text>
      <PasswordInput
        name="confirmPassword"
        control={control}
        hasError={!!errors.confirmPassword}
        ref={confirmPasswordRef}
        onFocus={() => scrollToInput(confirmPasswordRef)}
        onSubmitEditing={handleSubmit(onSubmit)}
      />
      {errors.confirmPassword && (
        <Text style={{ color: colors.destructive, marginBottom: 16 }}>
          {errors.confirmPassword.message}
        </Text>
      )}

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
            Create account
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

export default RegisterForm;
