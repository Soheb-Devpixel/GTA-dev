import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Props {
  location: string;
  phone: string;
  email: string;
}

export default function PersonalInfoProfile({ location, phone, email }: Props) {
  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>Personal Info</Text>
      <View style={styles.infoBlock}>
        <Text style={styles.label}>Location</Text>
        <Text style={styles.value}>{location}</Text>

        <Text style={styles.label}>Phone Number</Text>
        <Text style={styles.value}>{phone}</Text>

        <Text style={styles.label}>Email Address</Text>
        <Text style={styles.value}>{email}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    backgroundColor: "#fff",
    marginTop: verticalScale(6),
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#EAEAEA",
  },
  sectionTitle: {
    fontSize: moderateScale(15),
    fontWeight: "700",
    color: "#000",
    marginBottom: verticalScale(10),
  },
  infoBlock: {
    marginBottom: verticalScale(8),
  },
  label: {
    fontSize: moderateScale(13),
    fontWeight: "600",
    color: "#777",
    marginBottom: verticalScale(3),
  },
  value: {
    fontSize: moderateScale(14),
    color: "#000",
    fontWeight: "500",
  },
});
