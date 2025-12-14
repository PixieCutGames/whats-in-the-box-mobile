import React, { useRef } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ScrollView,
  TextInput,
} from "react-native";

import { useTheme } from "../../theme/useTheme";
import ToggleTags from "./ToggleTags";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";

export default function AuthScreen({ navigation }: any) {
  const [currentState, setCurrentState] = React.useState<"login" | "register">(
    "login"
  );
  const { colors } = useTheme();

  const scrollRef = useRef<ScrollView>(null);

  const scrollToInput = (inputRef: React.RefObject<TextInput | null>) => {
    setTimeout(() => {
      inputRef.current?.measureLayout(
        scrollRef.current?.getInnerViewNode(),
        (x: number, y: number) => {
          scrollRef.current?.scrollTo({ y: y - 40, animated: true });
        }
      );
    }, 150); // slight delay gives keyboard time to animate
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "center",
            padding: 20,
            backgroundColor: colors.background,
          }}
          keyboardShouldPersistTaps="handled"
        >
          {/* Segmented control */}
          <ToggleTags
            toggleState={currentState}
            setToggleState={setCurrentState}
          />

          {/* Card-like container */}
          {currentState === "login" && (
            <LoginForm scrollToInput={scrollToInput} navigation={navigation} />
          )}
          {currentState === "register" && (
            <RegisterForm
              scrollToInput={scrollToInput}
              navigation={navigation}
            />
          )}
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
