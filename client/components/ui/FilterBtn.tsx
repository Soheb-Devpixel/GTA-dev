import React from "react";
import { TouchableOpacity, StyleSheet, ViewStyle } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import { Colors } from "@/theme/color";

interface FilterButtonProps {
  onPress?: () => void;
  style?: ViewStyle;
  iconColor?: string;
  backgroundColor?: string;
  borderColor?: string;
}

export default function FilterButton({
  onPress,
  style,
  iconColor = "#757575",
  backgroundColor = "#FFFFFF",
  borderColor = "#E0E0E0",
}: FilterButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={[
        styles.button,
        { backgroundColor, borderColor },
        style,
      ]}
    >
      <MaterialIcons
        name="filter-alt"
        size={moderateScale(24)}
        color={iconColor}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: horizontalScale(48),
    height: verticalScale(48),
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: moderateScale(12),
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: moderateScale(2),
    shadowOffset: { width: 0, height: verticalScale(1) },
    elevation: 2,
  },
});
