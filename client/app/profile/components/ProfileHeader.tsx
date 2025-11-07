import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Props {
  isEditing: boolean;
  setIsEditing: (val: boolean) => void;
}

export default function ProfileHeader({ isEditing, setIsEditing }: Props) {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconWrapper}>
          <Ionicons name="chevron-back" size={moderateScale(22)} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>My Profile</Text>

        <View style={styles.iconWrapper}>
          {!isEditing && (
            <TouchableOpacity onPress={() => setIsEditing(true)}>
              <Image
                source={require("../../../assets/images/edit.png")}
                style={{ width: moderateScale(22), height: moderateScale(22) }}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
        </View>
      </View>
      <View style={styles.shadowDivider} />
    </View>
  );
}

const styles = StyleSheet.create({
  headerContainer: { backgroundColor: "#F9F9F9", elevation: 4 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(60),
    paddingBottom: verticalScale(20),
  },
  headerTitle: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    flex: 1,
    textAlign: "center",
  },
  iconWrapper: { width: horizontalScale(30), alignItems: "center" },
  shadowDivider: {
    height: verticalScale(1),
    backgroundColor: "#E5E5E5",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 3,
  },
});
