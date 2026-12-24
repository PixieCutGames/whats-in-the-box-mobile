import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthHeader from "../Components/AuthHeader";
import AuthScreen from "../screens/Auth/AuthScreen";
import VerificationScreen from "../screens/VerificationScreen";

const Stack = createNativeStackNavigator();

export default function AuthStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitle: () => <AuthHeader />,
        headerShadowVisible: false,
        headerStyle: { backgroundColor: "transparent" },
      }}
    >
      <Stack.Screen name="Auth" component={AuthScreen} />
      <Stack.Screen name="Verification" component={VerificationScreen} />
    </Stack.Navigator>
  );
}
