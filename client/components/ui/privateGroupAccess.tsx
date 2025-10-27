import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

const PrivateGroupAccess = () => {
  return (
    <View style={styles.container}>
      {/* Access Card */}
      <View style={styles.card}>
        <View style={styles.lockCircle}>
          <Ionicons name="lock-closed" size={moderateScale(22)} color="#FFFFFF" />
        </View>

        {/* Skeleton lines */}
        <View style={styles.skeletonLines}>
          <View style={styles.skeletonShort} />
          <View style={styles.skeletonLong} />
        </View>

        <Text style={styles.title}>Restricted Access</Text>
        <Text style={styles.subtitle}>Request to join this private group</Text>
      </View>
    </View>
  );
};

export default PrivateGroupAccess;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: verticalScale(583),
    paddingTop: verticalScale(113),
    paddingBottom: verticalScale(312),
    paddingHorizontal: horizontalScale(36),
    alignItems: "center",
    justifyContent: "flex-start",
  },
  card: {
    width: horizontalScale(330),
    backgroundColor: "#FFFFFF",
    borderRadius: moderateScale(8),
    alignItems: "center",
    paddingVertical: verticalScale(24),
    paddingHorizontal: horizontalScale(20),
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  lockCircle: {
    width: horizontalScale(48),
    height: horizontalScale(48),
    borderRadius: horizontalScale(24),
    backgroundColor: "#EA2934",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: verticalScale(16),
  },
  skeletonLines: {
    width: "100%",
    alignItems: "center",
    marginBottom: verticalScale(20),
  },
  skeletonShort: {
    width: "40%",
    height: verticalScale(6),
    backgroundColor: "#E6E6E6",
    borderRadius: moderateScale(4),
    marginBottom: verticalScale(6),
  },
  skeletonLong: {
    width: "70%",
    height: verticalScale(6),
    backgroundColor: "#E6E6E6",
    borderRadius: moderateScale(4),
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: "#000000",
    marginBottom: verticalScale(4),
  },
  subtitle: {
    fontSize: moderateScale(13),
    fontWeight: "400",
    color: "#565656",
  },
});
