import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../../../theme/Metrics";

interface PostInfoBarProps {
  author: string;
  timeAgo: string;
  mission?: string;
  activities?: string[];
}

export default function PostInfoBar({
  author,
  timeAgo,
  mission,
  activities = [],
}: PostInfoBarProps) {
  return (
    <View style={styles.container}>
      {/* 🔹 Header row (author + time) */}
      <View style={styles.topRow}>
        <Text style={styles.author}>{author}</Text>
        <Text style={styles.time}>{timeAgo}</Text>
      </View>

      {/* 🔹 Mission section */}
      {mission && (
        <View style={styles.missionContainer}>
          <Ionicons
            name="flag-outline"
            size={moderateScale(16)}
            color="#EA2934"
            style={{ marginRight: horizontalScale(6) }}
          />
          <Text style={styles.missionText}>{mission}</Text>
        </View>
      )}

      {/* 🔹 Activities list */}
      {activities.length > 0 && (
        <View style={styles.activitiesContainer}>
          {activities.map((act, index) => (
            <View key={index} style={styles.activityRow}>
              {/* <Ionicons
                name="checkmark-circle-outline"
                size={moderateScale(14)}
                color="#FFB803"
                style={{ marginRight: horizontalScale(6) }}
              /> */}
              <Text style={styles.activityText}>{act}</Text>
            </View>
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: horizontalScale(16),
    marginTop: verticalScale(8),
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  author: {
    fontSize: moderateScale(14),
    color: "#333",
    fontWeight: "600",
  },
  time: {
    fontSize: moderateScale(13),
    color: "#999",
  },
  missionContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: verticalScale(6),
  },
  missionText: {
    flex: 1,
    fontSize: moderateScale(13),
    color: "#444",
    lineHeight: verticalScale(18),
  },
  activitiesContainer: {
    marginTop: verticalScale(6),
    paddingLeft: horizontalScale(4),
  },
  activityRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: verticalScale(4),
  },
  activityText: {
    flex: 1,
    fontSize: moderateScale(13),
    color: "#090606ff",
    lineHeight: verticalScale(18),
  },
});
