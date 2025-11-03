import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import { Colors } from "@/theme/color";
import { router, useRouter } from "expo-router";

interface GroupListItemProps {
  name: string;
  members?: number;
  events?: number;
  type?: "public" | "private";       // Optional tag
  notificationCount?: number;        // Optional red badge
  isFavorite?: boolean;              // Optional favorite heart
  image?: any;                       // Optional image
  onPress?: () => void;
}

export default function GroupListItem({
  name,
  members,
  events,
  type,
  notificationCount,
  isFavorite = false,
  image,
  onPress,
}: GroupListItemProps) {
    const router = useRouter();

  // 👇 Create a full group object to pass as param
  const handlePress = () => {
    const groupData = {
      name,
      members,
      events,
      type,
      image,
    };

    router.push({
      pathname: "/group_screens/[group]",
      params: {
        group: JSON.stringify(groupData), // 🧠 Pass full group object
      },
    });
  };
  return (
    <TouchableOpacity style={styles.container} onPress={handlePress} activeOpacity={0.85}>
      {/* Left: Image or Icon */}
      <View style={styles.iconWrapper}>
        {image ? (
          <Image source={image} style={styles.image} resizeMode="cover" />
        ) : (
          <MaterialIcons name="groups" size={moderateScale(36)} color={Colors.red500 || "#EA2934"} />
        )}
      </View>

      {/* Middle: Info */}
      <View style={styles.infoSection}>
        <Text style={styles.title} numberOfLines={1}>
          {name}
        </Text>
        <Text style={styles.subText}>
          {members} Members · {events} Events
        </Text>
      </View>

      {/* Right: Optional Indicators */}
      <View style={styles.rightSection}>
        {/* Notification badge */}
        {notificationCount ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{notificationCount}</Text>
          </View>
        ) : null}

        {/* Type (Public/Private) */}
        {type ? (
          <View
            style={[
              styles.typeTag,
              type === "public" ? styles.publicTag : styles.privateTag,
            ]}
          >
            <Text
              style={[
                styles.typeText,
                type === "public" ? styles.publicText : styles.privateText,
              ]}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </Text>
          </View>
        ) : null}

        {/* Favorite icon */}
        {isFavorite ? (
          <MaterialIcons
            name="favorite"
            size={moderateScale(20)}
            color={Colors.red500 || "#EA2934"}
            style={{ marginLeft: horizontalScale(8) }}
          />
        ) : null}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    // borderRadius: moderateScale(12),
    paddingVertical: verticalScale(10),
    paddingHorizontal: horizontalScale(12),
    // marginBottom: verticalScale(8),
    // // shadowColor: "#000",
    // shadowOpacity: 0.05,
    // shadowRadius: moderateScale(3),
    // shadowOffset: { width: 0, height: 1 },
    elevation: 1,
  },
  iconWrapper: {
    width: horizontalScale(48),
    height: horizontalScale(48),
    borderRadius: 8,
    backgroundColor: "#FFEAEA",
    alignItems: "center",
    justifyContent: "center",
    marginRight: horizontalScale(10),
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    borderRadius: 8,
  },
  infoSection: {
    flex: 1,
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: "#1A1A1A",
  },
   typeText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
  },
  subText: {
    fontSize: moderateScale(13),
    color: "#757575",
    marginTop: verticalScale(2),
  },
  rightSection: {
    flexDirection: "row",
    alignItems: "center",
  },
  badge: {
    backgroundColor: "#E53935",
    borderRadius: 12,
    paddingHorizontal: horizontalScale(6),
    paddingVertical: verticalScale(2),
    marginLeft: horizontalScale(6),
  },
  badgeText: {
    color: "#FFF",
    fontSize: moderateScale(11),
    fontWeight: "600",
  },
  typeTag: {
    borderRadius: moderateScale(12),
    paddingHorizontal: horizontalScale(6),
    paddingVertical: verticalScale(2),
    borderWidth: 1,
    marginLeft: horizontalScale(6),
  },
  publicTag: {
    borderColor: "#00954F",
  },
  privateTag: {
    borderColor: "#FF9800",
  },
  publicText: {
    color: "#00954F",
    fontSize: moderateScale(12),
    fontWeight: "600",
  },
  privateText: {
    color: "#FF9800",
    fontSize: moderateScale(12),
    fontWeight: "600",
  },
});
