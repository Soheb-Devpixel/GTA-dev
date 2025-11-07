import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Props {
  name: string;
  bio: string;
}

export default function AvatarProfile({ name, bio }: Props) {
  return (
    <View style={styles.profileSection}>
      <View style={styles.avatarCircle}>
        <Text style={styles.avatarText}>
          {name
            ?.split(" ")
            .map((word) => word[0])
            .join("")
            .toUpperCase()}
        </Text>
      </View>

      <Text style={styles.name}>{name}</Text>
      <Text style={styles.bio}>{bio}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  profileSection: {
    backgroundColor: "#fff",
    alignItems: "center",
    paddingVertical: verticalScale(22),
    paddingHorizontal: horizontalScale(16),
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#EAEAEA",
  },
  avatarCircle: {
    width: horizontalScale(100),
    height: horizontalScale(100),
    borderRadius: moderateScale(50),
    backgroundColor: "#FFEBEE",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  avatarText: {
    fontSize: moderateScale(32),
    fontWeight: "700",
    color: "#000",
  },
  name: {
    fontSize: moderateScale(18),
    fontWeight: "700",
    color: "#000",
    marginBottom: verticalScale(6),
  },
  bio: {
    fontSize: moderateScale(14),
    color: "#373737",
    textAlign: "center",
    lineHeight: verticalScale(20),
    maxWidth: horizontalScale(300),
    fontWeight: "600",
  },
});
