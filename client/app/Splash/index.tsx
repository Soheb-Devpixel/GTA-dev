import React, { useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { horizontalScale, verticalScale } from "@/theme/Metrics";
import * as ExpoSplashScreen from "expo-splash-screen";


ExpoSplashScreen.preventAutoHideAsync(); // Keep the splash screen visible while we fetch resources
export default function SplashScreenComponent() {
  const router = useRouter();

  useEffect(() => {
    const prepare = async () => {
      await ExpoSplashScreen.hideAsync();
    };
    prepare();
    const timer = setTimeout(() => {
      router.replace("/(tabs)");
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ImageBackground
      source={require("@/assets/images/splash-background.png")}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        {/* GTA Logo */}
        <Image
          source={require("@/assets/images/gta-logo.png")}
          style={styles.logo}
          resizeMode="contain"
        />

        {/* Welcome Text Box */}
        <View style={styles.textContainer}>
          <Text style={styles.topTitle}>WELCOME TO THE</Text>
          <Text style={styles.mainTitle}>GLOBAL TELANGANA{"\n"}ASSOCIATION</Text>
          <Text style={styles.subtitle}>
            Your Home For Community, Culture, And Impact.
          </Text>
        </View>

      
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    height: "100%",
  },
  logo: {
    width: horizontalScale(200),
    height: verticalScale(200),
    marginBottom: verticalScale(30),
  },
  textContainer: {
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: verticalScale(24),
    paddingHorizontal: horizontalScale(32),
    borderRadius: 20,
    alignSelf: "stretch",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    gap: verticalScale(12),
  },
  topTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: "#373737",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  mainTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#A41D24",
    textAlign: "center",
    lineHeight: 32,
  },
  subtitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#373737",
    textAlign: "center",
    marginTop: verticalScale(8),
  },
  // 👇 Login button styling
  loginButton: {
    backgroundColor: "#A41D24",
    borderRadius: 12,
    paddingVertical: verticalScale(14),
    paddingHorizontal: horizontalScale(40),
    marginTop: verticalScale(30),
  },
  loginButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
    textAlign: "center",
    letterSpacing: 0.5,
  },
});
