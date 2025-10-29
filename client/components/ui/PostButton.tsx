import React from "react";
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import { Colors } from "@/theme/color";

interface PostButtonProps {
  onPress?: () => void;
  style?: ViewStyle; // 👈 allows position & overrides from parent
}

export default function PostButton({ onPress, style }: PostButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[styles.button, style]} // 👈 external style merged here
    >
      <Text style={styles.text}>Post +</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.red500 || "#EA2934",
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(10),
    paddingHorizontal: horizontalScale(20),
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
    zIndex: 999, // stays above other content
  },
  text: {
    color: "#fff",
    fontSize: moderateScale(15),
    fontWeight: "700",
  },
});
