import { horizontalScale, verticalScale } from "@/theme/Metrics";
import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

interface Group {
  image?: any;            // can be undefined/null → we'll show fallback
  name: string;
  members: number;
  notifications: number;
}

interface GroupCardProps {
  group: Group;
  onPress?: () => void;
}

export default function GroupCard({ group, onPress }: GroupCardProps) {
  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8} onPress={onPress}>
      {/* ── Upper media area ── */}
      <View style={styles.media}>
        {group.image ? (
          <Image source={group.image} style={styles.mediaImage} resizeMode="cover" />
        ) : (
          <View style={styles.mediaFallback}>
            {/* Default icon when no image */}
            <MaterialIcons name="groups" size={44} color="#C89A0E" />
          </View>
        )}

        {/* 🔔 Notification Badge */}
        {group.notifications > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{group.notifications}</Text>
          </View>
        )}
      </View>

      {/* ── Lower info area ── */}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {group.name}
        </Text>
        <Text style={styles.members}>{group.members} Members</Text>
      </View>
    </TouchableOpacity>
  );
}



const styles = StyleSheet.create({
  card: {
    width: horizontalScale(140),
    height: verticalScale(170),
    marginRight: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },

  // Upper rectangle
  media: {
    height: verticalScale(110),
    width: "100%",
    backgroundColor: "#FFF5D6", // soft tint like the screenshot (yellow)
    position: "relative",
  },
  mediaImage: {
    width: "100%",
    height: "100%",
  },
  mediaFallback: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  // Lower area
  info: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 10,
    paddingVertical: 8,
    justifyContent: "center",
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#222",
  },
  members: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },

  // Badge on media
  badge: {
    position: "absolute",
    top: 8,
    right: 6,
    backgroundColor: "#E53935",
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 22,
    alignItems: "center",
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
});
