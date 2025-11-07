import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/configs/firebaseClient"; // ✅ your firebase client config
import { horizontalScale, moderateScale, verticalScale } from "@/theme/Metrics";

export default function Login() {
  const router = useRouter();
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleFocus = (field: string) => setFocusedField(field);
  const handleBlur = () => setFocusedField(null);

  const handleLogin = async () => {
    const value = emailOrPhone.trim();

    if (!value || !password) {
      Alert.alert("Missing Fields", "Please enter your email and password.");
      return;
    }

    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

    if (!isEmail) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      const userCredential = await signInWithEmailAndPassword(auth, value, password);
      const user = userCredential.user;
      console.log("Logged in user:", user);

      if (router.canGoBack()) {
        router.back();  // 👈 goes back to the previous screen
      } else {
        router.replace("/(tabs)"); // fallback if no previous route exists
      }
    } catch (error: any) {

      let message = "Something went wrong.";
      if (error.code === "auth/user-not-found") message = "No user found with this email.";
      else if (error.code === "auth/wrong-password") message = "Incorrect password.";
      else if (error.code === "auth/invalid-email") message = "Invalid email address.";
      Alert.alert("Login Failed", message);
    } finally {
      setLoading(false);
    }
  };

  const renderFloatingInput = (
    label: string,
    value: string,
    setValue: React.Dispatch<React.SetStateAction<string>>,
    fieldKey: string,
    isPassword: boolean = false
  ) => {
    const isFocused = focusedField === fieldKey || value.length > 0;

    return (
      <View style={styles.inputContainer}>
        <Text
          style={[
            styles.floatingLabel,
            isFocused && styles.floatingLabelActive,
          ]}
        >
          {label}
        </Text>

        <View
          style={[
            styles.inputWrapper,
            isFocused && { borderColor: "#EA2934" },
          ]}
        >
          <TextInput
            style={styles.input}
            placeholder=""
            value={value}
            onFocus={() => handleFocus(fieldKey)}
            onBlur={handleBlur}
            onChangeText={setValue}
            secureTextEntry={isPassword ? !showPassword : false}
            autoCapitalize="none"
            keyboardType={
              fieldKey === "email" ? "email-address" : "default"
            }
          />
          {isPassword && (
            <TouchableOpacity
              onPress={() => setShowPassword((prev) => !prev)}
              style={styles.eyeButton}
            >
              <Ionicons
                name={showPassword ? "eye-outline" : "eye-off-outline"}
                size={20}
                color="#9B9B9B"
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Ionicons name="chevron-back" size={moderateScale(28)} color="#171A1F" />
          </TouchableOpacity>
        </View>

        {/* Title */}
        <View style={styles.titleSection}>
          <Text style={styles.loginTitle}>Login</Text>
          <Text style={styles.subtitle}>Welcome back to GTA</Text>
        </View>

        {/* Floating Input Fields */}
        <View style={styles.form}>
          {renderFloatingInput("Email Id", emailOrPhone, setEmailOrPhone, "email")}
          {renderFloatingInput("Password", password, setPassword, "password", true)}

          <TouchableOpacity
            style={[styles.loginButton, loading && { opacity: 0.6 }]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.loginButtonText}>
              {loading ? "Logging in..." : "Login"}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View style={styles.dividerContainer}>
          <View style={styles.line} />
          <Text style={styles.orText}>Or login using Gmail</Text>
          <View style={styles.line} />
        </View>

        {/* Google Login Button */}
        <TouchableOpacity style={styles.googleButton}>
          <Image
            source={require("@/assets/images/google-icon.png")}
            style={styles.googleImage}
            resizeMode="contain"
          />
        </TouchableOpacity>

        {/* Footer */}
        <Text style={styles.footerText}>
          Don’t have an account?{" "}
          <Text
            style={styles.footerLink}
            onPress={() => router.push("/auth/Signup")}
          >
            Create Account
          </Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff", marginTop: verticalScale(20) },
  scrollContent: {
    paddingHorizontal: horizontalScale(24),
    paddingTop: verticalScale(24),
    paddingBottom: verticalScale(40),
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(30),
  },
  backButton: { marginRight: horizontalScale(8) },
  titleSection: {
    alignItems: "center",
    marginBottom: verticalScale(40),
    gap: verticalScale(8),
  },
  loginTitle: { fontSize: 32, fontWeight: "700", color: "#373737" },
  subtitle: { fontSize: 14, color: "#9B9B9B" },
  form: { marginBottom: verticalScale(20), gap: verticalScale(16) },
  inputContainer: { width: "100%", position: "relative" },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 99,
    paddingHorizontal: horizontalScale(12),
    height: verticalScale(50),
    backgroundColor: "#FFF",
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#333",
    paddingVertical: 0,
  },
  floatingLabel: {
    position: "absolute",
    left: 26,
    top: 14,
    backgroundColor: "#fff",
    paddingHorizontal: horizontalScale(6),
    color: "#9B9B9B",
    fontSize: 15,
    zIndex: 1,
  },
  floatingLabelActive: {
    top: -8,
    fontSize: 12,
    color: "#EA2934",
    fontWeight: "500",
  },
  eyeButton: {
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    paddingLeft: 8,
  },
  loginButton: {
    backgroundColor: "#EA2934",
    borderRadius: 12,
    paddingVertical: verticalScale(14),
    alignItems: "center",
    marginTop: verticalScale(8),
  },
  loginButtonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: verticalScale(24),
  },
  line: { flex: 1, height: 1, backgroundColor: "#E0E0E0" },
  orText: {
    marginHorizontal: horizontalScale(10),
    color: "#212121",
    fontSize: 12,
    fontWeight: "600",
  },
  googleButton: {
    alignSelf: "center",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    padding: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  googleImage: { width: 48, height: 48 },
  footerText: {
    textAlign: "center",
    color: "#373737",
    marginTop: verticalScale(30),
    fontSize: 14,
    fontWeight: "500",
  },
  footerLink: {
    color: "#EA2934",
    fontWeight: "700",
    textDecorationLine: "underline",
    textDecorationStyle: "solid",
  },
});
