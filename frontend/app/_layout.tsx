import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { HabitProvider } from "../src/HabitContext";

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <HabitProvider>
        <StatusBar style="auto" />
        <Stack
          screenOptions={{
            headerShown: false,
            animation: "slide_from_right",
            contentStyle: { backgroundColor: "#F8F9FA" },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="home" />
          <Stack.Screen name="add-habit" options={{ presentation: "modal" }} />
          <Stack.Screen name="timer" />
          <Stack.Screen name="profile" />
        </Stack>
      </HabitProvider>
    </SafeAreaProvider>
  );
}
