import React from "react";
import { View, Text, TouchableOpacity, Alert, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
// import { router } from "expo-router";  // uncomment if you navigate on logout

interface Props {
  onLogout?: () => void; // optional custom handler
}

export default function ProfileLogoutSection({ onLogout }: Props) {
  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: () => {
          if (onLogout) {
            onLogout();
          } else {
            // router.replace("/login"); // 🔒 Uncomment this if navigation is needed
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.logoutScrollContainer}>
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons
          name="log-out-outline"
          size={moderateScale(18)}
          color="#fff"
          style={{ marginRight: horizontalScale(8) }}
        />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  logoutScrollContainer: {
    alignItems: "center",
    marginTop: verticalScale(80),
    marginBottom: verticalScale(40),
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#EA2934",
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(14),
    width: "90%",
  },
  logoutText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: moderateScale(16),
  },
});
