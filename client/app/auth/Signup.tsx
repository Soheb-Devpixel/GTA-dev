import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/theme/Metrics";

import { createUserWithEmailAndPassword ,GoogleAuthProvider, signInWithCredential} from "firebase/auth";
import { auth } from "@/configs/firebaseClient";
import { createUser } from "@services/authServices"; // ✅ use your new service
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";
import * as AuthSession from "expo-auth-session";

WebBrowser.maybeCompleteAuthSession();


export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleFocus = (field: string) => setFocusedField(field);
  const handleBlur = () => setFocusedField(null);

  const redirectUri = AuthSession.makeRedirectUri({
    // @ts-expect-error useProxy exists at runtime (Expo Go support)
    useProxy: true,
  });

  const [request, response, promptAsync] = Google.useAuthRequest({
    clientId: "312230969237-ckqri5cfkb3nuj04iup0dhc41d0mf4tr.apps.googleusercontent.com", // ✅ your Web client ID
    redirectUri, // ✅ required for Expo proxy
    scopes: ["profile", "email"],
    responseType: "id_token", // ✅ required for Firebase auth
  });

  
  React.useEffect(() => {
    const handleGoogleLogin = async () => {
      if (response?.type === "success") {
        try {
          const { id_token } = response.params;
          const credential = GoogleAuthProvider.credential(id_token);
          const userCredential = await signInWithCredential(auth, credential);
          const user = userCredential.user;
  
          console.log("✅ Google user:", user);
  
          // Send to backend to store user record
          const backendRes = await createUser({
            uid: user.uid,
            fullName: user.displayName || "",
            email: user.email || "",
            role: "Member",
          });
  
          if (backendRes.success) {
            console.log("✅ User added via backend:", backendRes);
            router.push("/(tabs)");
          } else {
            alert("Failed to save user: " + backendRes.message);
          }
        } catch (err: any) {
          console.error("❌ Google Sign-in Error:", err);
          alert("Google sign-in failed. Please try again.");
        }
      }
    };
  
    handleGoogleLogin();
  }, [response]);
  

  const handleSignup = async () => {
    if (!fullName || !email || !password || !confirmPassword) {
      alert("Please fill all fields.");
      return;
    }
  
    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }
  
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email.trim(),
        password
      );
  
      const user = userCredential.user;
      console.log("Firebase User Created:", user);

      const uid = user.uid;

      // ✅ Call backend to create user
      const response = await createUser({
        uid,
        fullName,
        email,
        role: "Member",
      });

      if (response.success) {
        console.log("✅ User added via backend:", response);
        router.push("/auth/Login");
      } else {
        alert("Failed to create account. " + response.message);
      }
    } catch (error: any) {
      console.error("Signup Error:", error);
      alert(error.message);
    }
  };
  

  const renderFloatingInput = (
    label: string,
    value: string,
    setValue: React.Dispatch<React.SetStateAction<string>>,
    fieldKey: string,
    isPassword: boolean = false,
    isConfirm?: boolean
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
            secureTextEntry={
              isPassword
                ? isConfirm
                  ? !showConfirmPassword
                  : !showPassword
                : false
            }
            value={value}
            onFocus={() => handleFocus(fieldKey)}
            onBlur={handleBlur}
            onChangeText={setValue}
            autoCapitalize="none"
          />

          {isPassword && (
            <TouchableOpacity
              onPress={() =>
                isConfirm
                  ? setShowConfirmPassword(!showConfirmPassword)
                  : setShowPassword(!showPassword)
              }
              style={styles.eyeButton}
            >
              <Ionicons
                name={
                  (isConfirm ? showConfirmPassword : showPassword)
                    ? "eye-outline"
                    : "eye-off-outline"
                }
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
    <ScrollView contentContainerStyle={styles.container}>
      {/* 🔙 Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="chevron-back" size={28} color="#000" />
      </TouchableOpacity>

      {/* 🧾 Title */}
      <View style={styles.createAccountContainer}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Sign up using your Email ID and Password
        </Text>
      </View>

      {/* ✏️ Input Fields */}
      <View style={styles.inputContainerGroup}>
        {renderFloatingInput("Full Name", fullName, setFullName, "fullName")}
        {renderFloatingInput("Email ID", email, setEmail, "email")}
        {renderFloatingInput("Password", password, setPassword, "password", true)}
        {renderFloatingInput(
          "Re-enter Password",
          confirmPassword,
          setConfirmPassword,
          "confirmPassword",
          true,
          true
        )}
      </View>

      {/* 🔘 Signup Button */}
      <TouchableOpacity style={styles.signupButton} onPress={handleSignup}>
        <Text style={styles.signupButtonText}>Create Account</Text>
      </TouchableOpacity>

      {/* Divider */}
      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>Or sign up using Gmail</Text>
        <View style={styles.line} />
      </View>

      {/* Google Signup */}
      <TouchableOpacity style={styles.googleButton} onPress={() => promptAsync()}>
        <Image
          source={require("@/assets/images/google-icon.png")}
          style={styles.googleIcon}
        />
      </TouchableOpacity>

      {/* Footer */}
      <Text style={styles.footerText}>
        By Joining GTA, You Agree To Our{" "}
        <Text style={styles.linkText}>Terms & Privacy.</Text>
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 24,
    backgroundColor: "#fff",
    alignItems: "center",
  },
  createAccountContainer: {
    alignItems: "center",
    marginTop: verticalScale(30),
    marginBottom: verticalScale(50),
    gap: 8,
  },
  backButton: {
    alignSelf: "flex-start",
    marginTop: 10,
    marginBottom: 20,
  },
  title: {
    fontSize: moderateScale(32),
    fontWeight: "700",
    color: "#373737",
  },
  subtitle: {
    fontSize: 14,
    color: "#9B9B9B",
    fontWeight: "500",
  },
  inputContainer: {
    width: "100%",
    position: "relative",
  },
  inputContainerGroup: {
    width: "100%",
    gap: 16,
    marginBottom: verticalScale(20),
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    borderWidth: 1,
    borderColor: "#D1D1D6",
    borderRadius: moderateScale(99),
    paddingHorizontal: moderateScale(16),
    height: verticalScale(50),
  },
  input: {
    flex: 1,
    fontSize: moderateScale(16),
    color: "#000",
    paddingVertical: 0,
  },
  eyeButton: {
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    paddingLeft: 8,
  },
  floatingLabel: {
    position: "absolute",
    left: 24,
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
  signupButton: {
    backgroundColor: "#EA2934",
    borderRadius: 12,
    width: "100%",
    paddingVertical: verticalScale(14),
    alignItems: "center",
    marginTop: 8,
  },
  signupButtonText: {
    color: "#fff",
    fontSize: moderateScale(16),
    fontWeight: "700",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 24,
    width: "100%",
    justifyContent: "center",
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#D7D7D7",
  },
  orText: {
    marginHorizontal: 8,
    color: "#212121",
    fontSize: moderateScale(12),
    fontWeight: "600",
  },
  googleButton: {
    borderRadius: 8,
    padding: 8,
    borderWidth: 1,
    borderColor: "#E5E5EA",
  },
  googleIcon: {
    width: 40,
    height: 40,
    resizeMode: "contain",
  },
  footerText: {
    marginTop: 30,
    fontSize: 12,
    color: "#8E8E93",
    textAlign: "center",
  },
  linkText: {
    color: "#007AFF",
  },
});
function setLoading(arg0: boolean) {
  throw new Error("Function not implemented.");
}

