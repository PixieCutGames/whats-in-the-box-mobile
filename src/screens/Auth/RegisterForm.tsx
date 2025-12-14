import { Text, TextInput, View } from "react-native";
import z from "zod";
import { useTheme } from "../../theme/useTheme";
import { useAuth } from "../../auth/useAuth";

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
    password: z.string().nonempty("Password is required!"),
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
  navigation: any;
  scrollToInput: (ref: React.RefObject<TextInput | null>) => void;
};
function RegisterForm({ navigation, scrollToInput }: RegisterFormProps) {
  const { colors } = useTheme();
  const { login } = useAuth();
  return (
    <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
      <Text>WITB Mobile — Register screen</Text>
    </View>
  );
}

export default RegisterForm;
