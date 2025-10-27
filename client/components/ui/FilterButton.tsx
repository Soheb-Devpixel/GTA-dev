import React from "react";
import { TouchableOpacity, StyleSheet, View, Text } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

type Props = {
  onPress?: () => void;
  size?: number;
  color?: string;
  filterCount?: number; // ✅ new optional prop
};

export default function FilterButton({
  onPress,
  size = 30,
  color = "#333",
  filterCount = 0,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.button}
      onPress={onPress}
      accessibilityLabel="Open filters"
      activeOpacity={0.8}
    >
      <MaterialIcons name="filter-alt" size={size} color={color} />

      {/* ✅ Show count only when > 0 */}
      {filterCount > 0 && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{filterCount}</Text>
        </View>
      )}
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
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "#EA2934",
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
  },
});
