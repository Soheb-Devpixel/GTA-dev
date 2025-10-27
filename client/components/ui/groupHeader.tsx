import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { horizontalScale, moderateScale, verticalScale } from "@/theme/Metrics";
import { Ionicons } from "@expo/vector-icons";
import { Href, useRouter } from "expo-router"; // 👈 import router

interface GroupHeaderProps {
  name: string;
  type: "Public" | "Private";
  image?: string;
  backPath?: Href; // 👈 optional prop if you want to go to a specific route
}

const GroupHeader: React.FC<GroupHeaderProps> = ({ name, type, image, backPath }) => {
  const router = useRouter();

  const handleBack = () => {
    if (backPath) {
      router.push(backPath); // 👈 go to specific route
    } else {
      router.back(); // 👈 go back to previous screen
    }
  };

  return (
    <View style={styles.container}>
      {/* Left back icon */}
      <TouchableOpacity onPress={handleBack} activeOpacity={0.7}>
        <Ionicons
          name="arrow-back"
          size={moderateScale(22)}
          color="#171A1F"
          style={styles.backIcon}
        />
      </TouchableOpacity>

      {/* Group avatar and text */}
      <View style={styles.groupInfo}>
        {image ? (
          <Image source={{ uri: image }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.placeholder]} />
        )}

        <View style={styles.textContainer}>
          <Text style={styles.groupName} numberOfLines={1}>
            {name}
          </Text>

          <View style={styles.typeBadge}>
            <Ionicons
              name={type === "Public" ? "globe-outline" : "lock-closed-outline"}
              size={moderateScale(12)}
              color="#6E6E73"
            />
            <Text style={styles.typeText}>{type}</Text>
          </View>
        </View>
      </View>

      {/* Right menu icon */}
      <Ionicons
        name="ellipsis-vertical"
        size={moderateScale(20)}
        color="#171A1F"
        style={styles.menuIcon}
      />
    </View>
  );
};

export default GroupHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: horizontalScale(12),
    paddingVertical: verticalScale(8),
    backgroundColor: "#fff",
    borderBottomWidth: 0.5,
    borderBottomColor: "#E0E0E0",
  },
  backIcon: {
    marginRight: horizontalScale(6),
  },
  groupInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(8),
  },
  avatar: {
    width: horizontalScale(40),
    height: horizontalScale(40),
    borderRadius: horizontalScale(8),
  },
  placeholder: {
    backgroundColor: "#ddd",
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  groupName: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: "#171A1F",
  },
  typeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: horizontalScale(12),
    paddingHorizontal: horizontalScale(6),
    paddingVertical: verticalScale(2),
    marginTop: verticalScale(2),
    alignSelf: "flex-start",
  },
  typeText: {
    fontSize: moderateScale(12),
    color: "#6E6E73",
    marginLeft: horizontalScale(4),
  },
  menuIcon: {
    marginLeft: horizontalScale(8),
  },
});
