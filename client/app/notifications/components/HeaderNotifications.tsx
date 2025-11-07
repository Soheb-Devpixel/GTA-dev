import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Props {
  totalCount: number;
}

export default function HeaderNotifications({ totalCount }: Props) {
  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity onPress={() => router.back()}>
        <Ionicons
          name="chevron-back"
          size={moderateScale(24)}
          color="#000"
          style={styles.backIcon}
        />
      </TouchableOpacity>

      <Text style={styles.headerTitle}>Notifications ({totalCount})</Text>

      {/* Placeholder to balance flex */}
      <View style={{ width: horizontalScale(24) }} />
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(5),
    paddingBottom: verticalScale(20),
  },
  headerTitle: {
    fontSize: moderateScale(18),
    fontWeight: "700",
    paddingTop: verticalScale(70),
    paddingRight: horizontalScale(50),
    paddingLeft: horizontalScale(65),
  },
  backIcon: { paddingVertical: verticalScale(8), paddingTop: verticalScale(73) },
});
