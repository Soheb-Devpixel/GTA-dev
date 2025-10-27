import React from "react";
import { TouchableOpacity, Text, StyleSheet, GestureResponderEvent } from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface PrimaryButtonProps {
  label: string;
  onPress?: (event: GestureResponderEvent) => void;
}

const PrimaryButton = ({ label, onPress }: PrimaryButtonProps) => {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  button: {
    height: verticalScale(52),
    backgroundColor: "#EA2934",
    borderRadius: moderateScale(12),
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "stretch",
    paddingHorizontal: horizontalScale(24),
    marginTop: verticalScale(16),
  },
  label: {
    color: "#FFFFFF",
    fontSize: moderateScale(16),
    fontWeight: "700",
    textAlign: "center",
  },
});
