import React from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  TextInputProps,
  Keyboard,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { Colors } from "@/theme/color";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "@/theme/Metrics";

interface SearchBarProps extends TextInputProps {
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  onClear?: () => void;
}

export default function SearchBar({
  placeholder = "Search",
  value,
  onChangeText,
  onClear,
  ...props
}: SearchBarProps) {
  const handleClear = () => {
    onChangeText("");
    onClear?.();
    Keyboard.dismiss();
  };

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
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#989898"
        {...props}
      />

      {/* ❌ Clear Button (only visible when typing) */}
      {value?.length > 0 && (
        <TouchableOpacity onPress={handleClear} style={styles.clearBtn}>
          <MaterialIcons
            name="close"
            size={moderateScale(20)}
            color="#999"
          />
        </TouchableOpacity>
      )}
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
    borderColor: "#E0E0E0",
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
    paddingVertical: 0,
  },
  clearBtn: {
    marginLeft: horizontalScale(8),
  },
});
