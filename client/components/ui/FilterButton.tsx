import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

type Props = {
  onPress?: () => void;
  size?: number;
  color?: string;
};

export default function FilterButton({ onPress, size = 30, color = "#333" }: Props) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} accessibilityLabel="Open filters">
      <MaterialIcons name="filter-alt" size={size} color={color} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    marginLeft: 8,
    padding: 8,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
});
