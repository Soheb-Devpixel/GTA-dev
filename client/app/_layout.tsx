import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider } from "../contexts/AuthContext";
import { useEffect } from "react";
import * as SplashScreen from "expo-splash-screen";
SplashScreen.preventAutoHideAsync();
export default function RootLayout() {
   useEffect(() => {
    const prepare = async () => {
      try {
        // simulate any async tasks like font loading
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (e) {
        console.warn(e);
      } finally {
        // :white_tick: hide splash when ready
        await SplashScreen.hideAsync();
        console.log(":white_tick: Splash screen hidden");
      }
    };
    prepare();
  }, []);
  // :white_tick: Once data is ready, load app stack
  return (
    <AuthProvider>
    <SafeAreaProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, animation: "none" }}>
        {/* Splash screen */}
        <Stack.Screen name="Splash/index" options={{ headerShown: false }} />
        {/* Main app tabs */}
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="event-details/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="notifications" options={{ headerShown: false }} />
        <Stack.Screen name="posts/[id]" options={{ headerShown: false }} />
      </Stack>
    </SafeAreaProvider>
    </AuthProvider>
  );
}