import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { ActivityIndicator, View, Text, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import { fetchGroups } from "@/services/groupServices";

export default function RootLayout() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // useEffect(() => {
  //   const loadGroups = async () => {
  //     try {
  //       console.log("🔄 Fetching groups...");
  //       const res = await fetchGroups();
  //       console.log("✅ Groups fetched:", res);
  //     } catch (err) {
  //       console.error("❌ Error fetching groups:", err);
  //       setError("Failed to load initial data. Please try again.");
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   loadGroups();
  // }, []);

  // 🌀 Show spinner while loading
  // if (loading) {
  //   return (
  //     <SafeAreaProvider>
  //       <View style={styles.loaderContainer}>
  //         <ActivityIndicator size="large" color="#EA2934" />
  //         <Text style={styles.loaderText}>Loading GTA app...</Text>
  //       </View>
  //     </SafeAreaProvider>
  //   );
  // }

  // // ⚠️ Show error screen if loading fails
  // if (error) {
  //   return (
  //     <SafeAreaProvider>
  //       <View style={styles.loaderContainer}>
  //         <Text style={styles.errorText}>{error}</Text>
  //         <Text
  //           style={styles.retry}
  //           onPress={() => {
  //             setError("");
  //             setLoading(true);
  //             setTimeout(() => {
  //               // retry fetch after 1 sec
  //               fetchGroups()
  //                 .then(() => setLoading(false))
  //                 .catch(() => setError("Still unable to connect"));
  //             }, 1000);
  //           }}
  //         >
  //           Retry
  //         </Text>
  //       </View>
  //     </SafeAreaProvider>
  //   );
  // }

  // ✅ Once data is ready, load app stack
  return (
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
  );
}

const styles = StyleSheet.create({
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  loaderText: {
    marginTop: 15,
    fontSize: 16,
    color: "#444",
  },
  errorText: {
    fontSize: 16,
    color: "red",
    marginBottom: 8,
  },
  retry: {
    color: "#EA2934",
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});
