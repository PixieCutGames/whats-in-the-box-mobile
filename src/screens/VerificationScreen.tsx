import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useTheme } from "../theme/useTheme";
import { useNavigation, useRoute } from "@react-navigation/native";
// import useVerify from "../../hooks/useVerify"; // will match your web hook
// import FormSuccess from "../../components/FormSuccess";
import { AlertCircle, MailIcon } from "lucide-react-native";
import FormErrors from "../Components/FormErrors";
import { VerificationScreenNavigationProp } from "../types/shared";

export default function VerificationScreen() {
  const navigation = useNavigation<VerificationScreenNavigationProp>();
  const route = useRoute();
  const params = route.params as { email?: string; prevPath?: string };

  const { colors, isDark } = useTheme();
  const { loadingResend, resendVerification, resendData, resendError } =
    useVerify();

  const verificationEmail = params?.email;
  const prevPath = params?.prevPath || null;

  const [resendCooldown, setResendCooldown] = useState(0);

  // user shouldn't be logged in yet; clear any tokens
  useEffect(() => {
    // tokenManager.clear();
  }, []);

  // Countdown timer
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(
        () => setResendCooldown(resendCooldown - 1),
        1000
      );
      return () => clearTimeout(timer);
    }
  }, [resendCooldown]);

  const handleResendVerification = () => {
    resendVerification(
      { email: verificationEmail },
      () => setResendCooldown(30),
      () => setResendCooldown(30)
    );
  };

  const getHandleResendVerificationText = () => {
    if (resendCooldown > 0) return `Resend in ${resendCooldown}s`;
    if (loadingResend) return "Resending verification email...";
    return "Resend verification email";
  };

  return (
    <ScrollView
      contentContainerStyle={{
        flexGrow: 1,
        justifyContent: "center",
        padding: 20,
      }}
      keyboardShouldPersistTaps="handled"
    >
      <View
        style={{
          backgroundColor: colors.card,
          borderRadius: 12,
          padding: 24,
          shadowColor: colors.shadow,
          shadowOpacity: 0.1,
          shadowRadius: 6,
          elevation: 4,
        }}
      >
        {/* Top Icon */}
        <View
          style={{
            width: 64,
            height: 64,
            borderRadius: 32,
            backgroundColor: colors.primary + "20",
            alignSelf: "center",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 20,
          }}
        >
          <MailIcon width={32} height={32} fill={colors.primary} />
        </View>

        {/* Title */}
        <Text
          style={{
            textAlign: "center",
            fontSize: 20,
            fontWeight: "600",
            color: colors["text-primary"],
            marginBottom: 8,
          }}
        >
          {prevPath
            ? "Verify your email to continue"
            : "Please verify your email"}
        </Text>

        {/* Description */}
        <Text
          style={{
            textAlign: "center",
            fontSize: 14,
            color: colors["text-secondary"],
            marginBottom: 24,
          }}
        >
          {!!prevPath
            ? `We've sent a verification link to ${verificationEmail}. Check your inbox and click the link to activate your account.`
            : `Your account is created, but your email isn't verified yet.`}
        </Text>

        {/* Success message (resend) */}
        {resendCooldown > 0 && !!resendData && (
          <FormSuccess
            title="Verification email sent again!"
            message="Check your inbox. The link is on its way."
          />
        )}

        {/* Error message */}
        {resendCooldown > 0 && !!resendError && (
          <View
            style={{
              backgroundColor: isDark
                ? "rgba(248, 113, 113, 0.10)"
                : "rgba(239, 68, 68, 0.10)",
              borderWidth: 1,
              borderRadius: 8,
              borderColor: isDark
                ? "rgba(248, 113, 113, 0.20)"
                : "rgba(239, 68, 68, 0.20)",
              padding: 16,
            }}
          >
            <View style={{ alignItems: "center", gap: 2 }}>
              <AlertCircle fill={colors.destructive} />
              <Text style={{ color: colors.destructive, fontWeight: "500" }}>
                {resendError.message}
              </Text>
            </View>
            <Text
              style={{
                fontSize: 14,
                color: colors["muted-foreground"],
                marginTop: 24,
              }}
            >
              Please wait 30 seconds before requesting another email.
            </Text>
          </View>
        )}

        {resendCooldown > 0 && !!resendData && (
          <div className="bg-success/10 dark:bg-success-dark/10 border border-success/20 dark:border-success-dark/20 rounded-lg p-4 mb-3">
            <div className="flex items-center gap-2 text-success dark:text-success-dark mb-1">
              <CheckCircle className="h-4 w-4" />
              <span className="font-medium">
                Verification email sent again!
              </span>
            </div>
            <p className="text-sm text-muted-foreground dark:text-muted-dark-foreground ml-6">
              Check your inbox. The link is on its way.
            </p>
          </div>
        )}

        {/* Buttons */}
        <TouchableOpacity
          disabled={resendCooldown > 0 || loadingResend}
          onPress={handleResendVerification}
          style={{
            borderWidth: 1,
            borderColor: colors.primary,
            borderRadius: 8,
            paddingVertical: 12,
            alignItems: "center",
            marginBottom: 12,
            opacity: resendCooldown > 0 || loadingResend ? 0.5 : 1,
          }}
        >
          <Text style={{ color: colors.primary, fontWeight: "500" }}>
            {getHandleResendVerificationText()}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("Auth", { state: "register" })}
          style={{
            borderWidth: 1,
            borderColor: colors.border,
            borderRadius: 8,
            paddingVertical: 12,
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <Text style={{ color: colors["text-primary"], fontWeight: "500" }}>
            Change email
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.navigate("Auth", { state: "login" })}
          style={{ paddingVertical: 12, alignItems: "center" }}
        >
          <Text style={{ color: colors["text-secondary"] }}>Back to login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
