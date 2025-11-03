import React from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Pressable,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/theme/Metrics";
import { router } from "expo-router";

export default function LoginPromptModal({
  visible,
  onClose,
}: {
  visible: boolean;
  onClose: () => void;
}) {
  const handleLogin = () => {
    onClose();
    router.push("/auth/Login");
  };

  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.card}>
          {/* Close button */}
          <View style={styles.headerRow}>
            <Text style={styles.title}>Login to GTA</Text>
            <Pressable style={styles.closeButton} onPress={onClose}>
              <Ionicons name="close" size={30} color="#171A1F" />
            </Pressable>
          </View>

          {/* Title */}
          

          {/* Custom Crown Icon */}
          <View style={styles.iconWrapper}>
            <Image
              source={require("@/assets/images/crown.png")}
              style={styles.crownIcon}
              resizeMode="contain"
            />
          </View>

          {/* Description */}
          <Text style={styles.description}>
            Login to access all the exclusive features GTA has to offer and be a
            part of the community.
          </Text>

          {/* Login button */}
          <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
            <Text style={styles.loginButtonText}>Login Now</Text>
          </TouchableOpacity>

          {/* Skip option */}
          <TouchableOpacity onPress={onClose}>
            <Text style={styles.skipText}>Skip for now</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "92%",
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingVertical: verticalScale(28),
    paddingHorizontal: horizontalScale(22),
    alignItems: "center",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
  closeButton: {
    
    position: "absolute",
    top: 0,
    right: 0,
    padding: 0,
  },
  title: {
    fontSize: moderateScale(24),
    fontWeight: "700",
    color: "#373737",
    marginBottom: verticalScale(18),
  },
  iconWrapper: {
    backgroundColor: "#FDEAEB",
    borderRadius: moderateScale(56),
    padding: 16,
    marginBottom: verticalScale(16),
    justifyContent: "center",
    alignItems: "center",
  },
  crownIcon: {
    width: horizontalScale(44),
    height: verticalScale(44),
    tintColor: "#A41D24", // matches your red theme
  },
  description: {
    fontSize: moderateScale(16),
    fontWeight: "500",
    color: "#373737",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: verticalScale(28),
    paddingHorizontal: horizontalScale(10),
  },
  loginButton: {
    backgroundColor: "#EA2934",
    borderRadius: 10,
    width: "100%",
    paddingVertical: verticalScale(12),
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  loginButtonText: {
    color: "#F5F5F5",
    fontWeight: "600",
    fontSize: moderateScale(16),
  },
  skipText: {
    color: "#2C2C2C",
    fontSize: moderateScale(16),
    fontWeight: "600",
  },
  headerRow: {
    width: "100%",
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: verticalScale(18),
  },
});
