import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { useAuth } from "../auth/useAuth";
import { useTheme } from "../theme/useTheme";

type LoginForm = {
  email: string;
  password: string;
};

const schema = z.object({
  email: z.email("Invalid email"),
  password: z.string("Password is required"),
});

export default function LoginScreen({ navigation }: any) {
  const { colors } = useTheme();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginForm) => {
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
        flex: 1,
        backgroundColor: colors.background,
        padding: 20,
        justifyContent: "center",
      }}
    >
      {/* Logo + App name */}
      <View style={{ alignItems: "center", marginBottom: 30 }}>
        <Text
          style={{ fontSize: 32, fontWeight: "700", color: colors.primary }}
        >
          WITB
        </Text>
        <Text style={{ color: colors["text-primary"], opacity: 0.7 }}>
          Whats in the box
        </Text>
      </View>

      {/* Segmented control */}
      <View
        style={{
          flexDirection: "row",
          backgroundColor: colors.card,
          borderRadius: 8,
          padding: 4,
          marginBottom: 25,
        }}
      >
        <Pressable
          onPress={() => {}}
          style={{
            flex: 1,
            backgroundColor: colors.primary,
            borderRadius: 6,
            paddingVertical: 10,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "600" }}>Login</Text>
        </Pressable>

        <Pressable
          onPress={() => navigation.navigate("Register")}
          style={{
            flex: 1,
            paddingVertical: 10,
            alignItems: "center",
          }}
        >
          <Text style={{ color: colors["text-primary"] }}>Register</Text>
        </Pressable>
      </View>

      {/* Card-like container */}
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

        {/* EMAIL */}
        <Text style={{ color: colors["text-primary"], marginBottom: 6 }}>
          Email
        </Text>
        <Controller
          control={control}
          name="email"
          render={({ field }) => (
            <TextInput
              value={field.value}
              onChangeText={field.onChange}
              autoCapitalize="none"
              keyboardType="email-address"
              style={{
                color: colors["text-primary"],
                backgroundColor: colors.background,
                borderWidth: 1,
                borderColor: errors.email ? "red" : colors.background,
                borderRadius: 8,
                padding: 12,
                marginBottom: 4,
              }}
            />
          )}
        />
        {errors.email && (
          <Text style={{ color: "red", marginBottom: 12 }}>
            {errors.email.message}
          </Text>
        )}

        {/* PASSWORD */}
        <Text style={{ color: colors["text-primary"], marginBottom: 6 }}>
          Password
        </Text>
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
                  borderColor: errors.password ? "red" : colors.background,
                  borderRadius: 8,
                  paddingHorizontal: 12,
                  marginBottom: 4,
                }}
              >
                <TextInput
                  value={field.value}
                  onChangeText={field.onChange}
                  secureTextEntry={!showPassword}
                  style={{
                    flex: 1,
                    color: colors["text-primary"],
                    paddingVertical: 12,
                  }}
                />
                <Pressable onPress={() => setShowPassword((v) => !v)}>
                  <Text style={{ color: colors.primary }}>
                    {showPassword ? "Hide" : "Show"}
                  </Text>
                </Pressable>
              </View>
            )}
          />
        </View>
        {errors.password && (
          <Text style={{ color: "red", marginBottom: 12 }}>
            {errors.password.message}
          </Text>
        )}

        {/* Remember / Forgot */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <Pressable
            onPress={() => setRemember((v) => !v)}
            style={{ flexDirection: "row", alignItems: "center" }}
          >
            <View
              style={{
                width: 18,
                height: 18,
                borderRadius: 4,
                borderWidth: 1,
                borderColor: colors["text-primary"],
                backgroundColor: remember ? colors.primary : "transparent",
                marginRight: 6,
              }}
            />
            <Text style={{ color: colors["text-primary"] }}>Remember me</Text>
          </Pressable>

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
            opacity: loading ? 0.7 : 1,
          }}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>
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
          <View style={{ flex: 1, height: 1, backgroundColor: "#ccc" }} />
          <Text
            style={{
              marginHorizontal: 10,
              color: colors["text-primary"],
              opacity: 0.6,
            }}
          >
            or continue with
          </Text>
          <View style={{ flex: 1, height: 1, backgroundColor: "#ccc" }} />
        </View>

        {/* Google Login Button */}
        <TouchableOpacity
          style={{
            borderWidth: 1,
            borderColor: "#ddd",
            paddingVertical: 12,
            borderRadius: 8,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ fontSize: 16 }}>Google</Text>
        </TouchableOpacity>

        {submitError && (
          <Text style={{ color: "red", marginTop: 16, textAlign: "center" }}>
            {submitError}
          </Text>
        )}
      </View>
    </View>
  );
}
