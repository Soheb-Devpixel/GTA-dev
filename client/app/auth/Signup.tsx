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

export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  // 👁️ password visibility states
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleFocus = (field: string) => setFocusedField(field);
  const handleBlur = () => setFocusedField(null);

  const handleSignup = () => {
    console.log("Creating account:", { fullName, emailOrPhone, password });
  };

  // 🔹 Floating Input Component (with optional eye icon)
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
        {/* Floating Label */}
        <Text
          style={[
            styles.floatingLabel,
            isFocused && styles.floatingLabelActive,
          ]}
        >
          {label}
        </Text>

        {/* Input + Eye Icon */}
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
          />

          {/* 👁️ Eye toggle */}
          {isPassword && (
            <TouchableOpacity
              onPress={() =>
                isConfirm
                  ? setShowConfirmPassword((prev) => !prev)
                  : setShowPassword((prev) => !prev)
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

      {/* 🧾 Title Section */}
      <View style={styles.createAccountContainer}>
        <Text style={styles.title}>Create Account</Text>
        <Text style={styles.subtitle}>
          Sign up using your Email id or phone number
        </Text>
      </View>

      {/* ✏️ Input Fields */}
      <View style={styles.inputContainerGroup}>
        {renderFloatingInput("Full Name", fullName, setFullName, "fullName")}
        {renderFloatingInput(
          "Email Id/Phone No.",
          emailOrPhone,
          setEmailOrPhone,
          "email"
        )}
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

      {/* 🔘 Create Account Button */}
      <TouchableOpacity style={styles.signupButton} onPress={handleSignup}>
        <Text style={styles.signupButtonText}>Create Account</Text>
      </TouchableOpacity>

      {/* OR Divider */}
      <View style={styles.dividerContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>Or sign up using Gmail</Text>
        <View style={styles.line} />
      </View>

      {/* 🟡 Google Signup */}
      <TouchableOpacity style={styles.googleButton}>
        <Image
          source={require("@/assets/images/google-icon.png")}
          style={styles.googleIcon}
        />
      </TouchableOpacity>

      {/* ⚖️ Footer */}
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

  /** INPUT SECTION **/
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
    paddingHorizontal: moderateScale(16), // 🔽 Reduced from 16 to 12
    height: verticalScale(50),
  },
  input: {
    flex: 1,
    fontSize: moderateScale(16),
    color: "#000",
    paddingVertical: 0, // keeps text centered vertically
  },
  eyeButton: {
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    paddingLeft: 8,
  },
  floatingLabel: {
    position: "absolute",
    left: 24, // 🔽 reduced from 30 to better align with new padding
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

  /** BUTTONS & FOOTER **/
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
