import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/theme/Metrics";

export default function VerifyOTP() {
  const [otp, setOtp] = useState(["", "", "", ""]);
  const inputs = useRef<(TextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    if (text && index < otp.length - 1) {
      inputs.current[index + 1]?.focus();
    }
  };

  const { uid, email, fullName } = useLocalSearchParams<{
    uid: string;
    email: string;
    fullName: string;
  }>();

  const handleBackspace = (text: string, index: number) => {
    if (!text && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async () => {
    const otpCode = otp.join("");
    if (otpCode.length < 4) {
      alert("Please enter the complete 4-digit code.");
      return;
    }

    // 🧠 Replace this with your real OTP validation later
    if (otpCode !== "1234") {
      alert("Invalid OTP. Please try again.");
      return;
    }

    try {
      if (!uid || !email || !fullName) {
        alert("Missing user data. Please sign up again.");
        router.push("/auth/Signup");
        return;
      }

      
    } catch (error: any) {
      console.error("❌ Error:", error);
      alert(error.message || "Something went wrong. Please try again.");
    }
  };

  return (
    <SafeAreaView style={styles.safeContainer}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={28} color="#000" />
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Enter Authentication Code</Text>
          <Text style={styles.subtitle}>
            Enter the 4-digit code sent via the Email Id
          </Text>
          <Text style={styles.emailText}>{email}</Text>
        </View>

        {/* OTP Input Boxes */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(ref) => {
                inputs.current[index] = ref;
              }}
              style={[styles.otpInput, digit ? styles.filledOtpBox : null]}
              value={digit}
              onChangeText={(text) => handleChange(text, index)}
              onKeyPress={({ nativeEvent }) => {
                if (nativeEvent.key === "Backspace") {
                  handleBackspace(digit, index);
                }
              }}
              keyboardType="numeric"
              maxLength={1}
              autoFocus={index === 0}
              textAlign="center"
            />
          ))}
        </View>

        {/* Verify Button */}
        <TouchableOpacity style={styles.verifyButton} onPress={handleSubmit}>
          <Text style={styles.verifyText}>Create Account</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.resendText}>Resend Code</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>
          By Joining GTA, You Agree To Our{" "}
          <Text style={styles.linkText}>Terms & Privacy.</Text>
        </Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: "#fff" },
  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: horizontalScale(24),
    paddingTop: verticalScale(30),
  },
  backButton: { alignSelf: "flex-start", marginBottom: verticalScale(20) },
  header: { alignItems: "center", marginBottom: verticalScale(40) },
  title: {
    fontSize: moderateScale(26),
    fontWeight: "700",
    color: "#373737",
    textAlign: "center",
  },
  subtitle: {
    fontSize: moderateScale(14),
    color: "#9B9B9B",
    marginTop: verticalScale(6),
    textAlign: "center",
  },
  emailText: {
    fontSize: moderateScale(14),
    color: "#EA2934",
    fontWeight: "600",
    marginTop: verticalScale(4),
  },
  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    marginBottom: verticalScale(30),
  },
  otpInput: {
    width: horizontalScale(55),
    height: verticalScale(60),
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#E0E0E0",
    fontSize: moderateScale(22),
    fontWeight: "600",
    color: "#000",
  },
  filledOtpBox: { borderColor: "#EA2934" },
  verifyButton: {
    backgroundColor: "#EA2934",
    borderRadius: 12,
    width: "100%",
    paddingVertical: verticalScale(14),
    alignItems: "center",
    marginBottom: verticalScale(16),
  },
  verifyText: { color: "#fff", fontWeight: "700", fontSize: moderateScale(16) },
  resendText: {
    color: "#171A1F",
    fontSize: moderateScale(15),
    fontWeight: "500",
    marginTop: verticalScale(8),
  },
  footerText: {
    position: "absolute",
    bottom: verticalScale(20),
    fontSize: moderateScale(12),
    color: "#8E8E93",
    textAlign: "center",
  },
  linkText: { color: "#007AFF" },
});
