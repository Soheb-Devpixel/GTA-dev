import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import { Colors } from "@/theme/color";

interface GroupListItemProps {
  id: string;
  name: string;
  members?: number;
  events?: number;
  type?: "public" | "private";
  notificationCount?: number;
  isFavorite?: boolean;
  image?: any;
  onPress?: () => void; // ✅ parent handles navigation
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
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.85}>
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
          {members ?? 0} Members · {events ?? 0} Events
        </Text>
      </View>

      {/* Right: Indicators */}
      <View style={styles.rightSection}>
        {notificationCount ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{notificationCount}</Text>
          </View>
        ) : null}

        {type && (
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
        )}

        {isFavorite && (
          <MaterialIcons
            name="favorite"
            size={moderateScale(20)}
            color={Colors.red500 || "#EA2934"}
            style={{ marginLeft: horizontalScale(8) }}
          />
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: verticalScale(10),
    paddingHorizontal: horizontalScale(12),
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
  typeText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
  },
  publicText: {
    color: "#00954F",
  },
  privateText: {
    color: "#FF9800",
  },
});
