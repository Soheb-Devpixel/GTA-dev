import React from "react";
import { View, TextInput, StyleSheet, TextInputProps } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "@/theme/color";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface SearchBarProps extends TextInputProps {
  placeholder?: string;
}

export default function SearchBar({ placeholder = "Search", ...props }: SearchBarProps) {
  return (
    <View style={styles.container}>
      {/* 🔍 Search Icon */}
      <MaterialIcons
        name="search"
        size={moderateScale(22)}
        color={Colors.red500 || "#EA2934"}
        style={styles.icon}
      />

      {/* 📝 Input */}
      <TextInput
        style={styles.input}
        placeholder={placeholder}
        placeholderTextColor="#989898"
        {...props}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    height: verticalScale(48),
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E0E0", // light border
    borderRadius: 99,
    paddingHorizontal: horizontalScale(16),
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  icon: {
    marginRight: horizontalScale(8),
  },
  input: {
    flex: 1,
    fontSize: moderateScale(14),
    color: "#1C1C1E",
    paddingVertical: 0, // keeps icon aligned perfectly
  },
});
