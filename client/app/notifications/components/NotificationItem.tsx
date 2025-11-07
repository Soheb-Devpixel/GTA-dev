import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

export type NotificationType = "posts" | "likes" | "comments" | "events" | "donations";

export interface Notification {
  id: string;
  title: string;
  icon?: string;
  avatar?: string;
  thumb?: string;
  type: NotificationType;
  date?: string;
}

/** ⏰ Utility: Relative Time Formatter */
function getRelativeTime(dateString?: string): string {
  if (!dateString) return "";
  const now = new Date();
  const then = new Date(dateString);
  const diffMs = now.getTime() - then.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return then.toLocaleDateString();
}

export default function NotificationItem({ item }: { item: Notification }) {
  const handlePress = () => {
    if (item.type === "posts") {
      router.push({
        pathname: "/posts/[id]",
        params: {
          id: item.id,
          authorName: "GTA Admin",
          text: item.title,
          thumbnail: item.thumb || "https://picsum.photos/seed/default/400/300",
          likes: 45,
          commentsCount: 10,
          timeAgo: getRelativeTime(item.date),
          profileImage: item.avatar || "https://randomuser.me/api/portraits/men/45.jpg",
        },
      });
    }
  };

  return (
    <TouchableOpacity
      style={styles.itemContainer}
      onPress={handlePress}
      activeOpacity={item.type === "posts" ? 0.8 : 1}
    >
      {/* Left Avatar / Icon */}
      <View style={styles.left}>
        {item.avatar ? (
          <Image source={{ uri: item.avatar }} style={styles.avatar} />
        ) : (
          <Ionicons
            name={item.icon && item.icon.trim() !== "" ? (item.icon as any) : "notifications-outline"}
            size={moderateScale(24)}
            color="#EA2934"
          />
        )}
      </View>

      {/* Middle Section */}
      <View style={styles.middle}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.time}>{getRelativeTime(item.date)}</Text>
      </View>

      {/* Optional Right Thumbnail */}
      {item.thumb && <Image source={{ uri: item.thumb }} style={styles.thumb} />}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(10),
    paddingHorizontal: horizontalScale(8),
    borderBottomWidth: 0.8,
    borderBottomColor: "#eee",
  },
  left: { marginRight: horizontalScale(12) },
  avatar: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
  },
  middle: { flex: 1 },
  title: { fontSize: moderateScale(14), color: "#000", fontWeight: "500" },
  time: { fontSize: moderateScale(12), color: "#808080", marginTop: verticalScale(2) },
  thumb: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(6),
    marginLeft: horizontalScale(10),
  },
});
