import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Props {
  handleEdit: () => void;
}

export default function HeaderProfile({ handleEdit }: Props) {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={moderateScale(22)} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Profile</Text>

        <TouchableOpacity onPress={handleEdit}>
          <Ionicons name="ellipsis-vertical" size={moderateScale(20)} color="#000" />
        </TouchableOpacity>
      </View>
      <View style={styles.shadowDivider} />
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    zIndex: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(55),
    paddingBottom: verticalScale(16),
  },
  headerTitle: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    textAlign: "center",
  },
  shadowDivider: {
    height: 1,
    backgroundColor: "#E5E5E5",
  },
});
