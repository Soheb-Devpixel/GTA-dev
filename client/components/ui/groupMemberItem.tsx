import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface GroupMemberItemProps {
  name: string;
  joinedYear?: string;
  photo?: any; // Optional image
  onPress?: () => void; // Function for arrow button
}

export default function GroupMemberItem({
  name,
  joinedYear,
  photo,
  onPress,
}: GroupMemberItemProps) {
  return (
    <View style={styles.container}>
      {/* Left: Avatar */}
      <View style={styles.leftSection}>
        {photo ? (
          <Image source={photo} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.placeholder]}>
            <MaterialIcons name="person" size={moderateScale(24)} color="#8162FF" />
          </View>
        )}

        <View>
          <Text style={styles.name}>{name}</Text>
          {joinedYear && (
            <Text style={styles.subText}>Member since {joinedYear}</Text>
          )}
        </View>
      </View>

      {/* Right: Arrow */}
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <MaterialIcons
          name="chevron-right"
          size={moderateScale(20)}
          color="#989898"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(10),
    borderBottomWidth: 1,
    borderBottomColor: "#EAEAEA",
    backgroundColor: "#FFF",
  },
  leftSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(10),
  },
  avatar: {
    width: horizontalScale(40),
    height: horizontalScale(40),
    borderRadius: horizontalScale(20),
  },
  placeholder: {
    backgroundColor: "#C8D4FF",
    justifyContent: "center",
    alignItems: "center",
  },
  name: {
    fontSize: moderateScale(14),
    fontWeight: "700",
    color: "#1C1C1E",
  },
  subText: {
    fontSize: moderateScale(12),
    color: "#989898",
    marginTop: verticalScale(2),
  },
});
