import React from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Props {
  isEditing: boolean;
  location: string;
  setLocation: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
}

export default function ProfilePersonalInfo({
  isEditing,
  location,
  setLocation,
  phone,
  setPhone,
  email,
  setEmail,
}: Props) {
  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>Personal Info</Text>
      {isEditing ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Location"
            value={location}
            onChangeText={setLocation}
          />
          <TextInput
            style={styles.input}
            placeholder="Phone Number"
            value={phone}
            onChangeText={setPhone}
          />
          <TextInput
            style={styles.input}
            placeholder="Email Address"
            value={email}
            onChangeText={setEmail}
          />
        </>
      ) : (
        <>
          <Text style={styles.label}>Location</Text>
          <Text style={styles.value}>{location}</Text>
          <Text style={styles.label}>Phone Number</Text>
          <Text style={styles.value}>{phone}</Text>
          <Text style={styles.label}>Email Address</Text>
          <Text style={styles.value}>{email}</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    backgroundColor: "#fff",
    marginTop: verticalScale(6),
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(12),
  },
  sectionTitle: {
    fontSize: moderateScale(15),
    fontWeight: "700",
    color: "#000",
    marginBottom: verticalScale(10),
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
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(12),
    paddingHorizontal: horizontalScale(16),
    marginBottom: verticalScale(10),
    fontSize: moderateScale(14),
    backgroundColor: "#fff",
  },
});
