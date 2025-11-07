import React from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../../../theme/Metrics";


interface PostHeaderProps {
  authorName: string;
  timeAgo: string;
  profileImage?: string;
  onBack: () => void; // 👈 Added for navigation back
}

export default function PostHeader({
  authorName,
  timeAgo,
  profileImage,
  onBack,
}: PostHeaderProps) {
  return (
    <View style={styles.header}>
      {/* 🔙 Back Button */}
      <TouchableOpacity onPress={onBack} style={styles.backBtn}>
        <Ionicons name="chevron-back" size={moderateScale(24)} color="#000" />
      </TouchableOpacity>

      {/* 👤 Author Info */}
      <View style={styles.authorRow}>
        {profileImage ? (
          <Image source={{ uri: profileImage }} style={styles.avatar} />
        ) : (
          <View style={styles.defaultAvatar}>
            <Ionicons name="person" size={moderateScale(20)} color="#fff" />
          </View>
        )}
        <View>
          <Text style={styles.authorName}>{authorName}</Text>
          <Text style={styles.postDate}>{timeAgo}</Text>
        </View>
      </View>

      {/* ⋮ Menu */}
      <TouchableOpacity style={styles.moreBtn}>
        <Ionicons
          name="ellipsis-vertical"
          size={moderateScale(20)}
          color="#000"
        />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(60),
    paddingBottom: verticalScale(10),
    backgroundColor: "#fff",
  },
  backBtn: {
    paddingRight: horizontalScale(8),
  },
  authorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(10),
  },
  avatar: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
  },
  defaultAvatar: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: "rgba(105,159,216,1)",
    justifyContent: "center",
    alignItems: "center",
  },
  authorName: {
    fontSize: moderateScale(15),
    fontWeight: "600",
  },
  postDate: {
    fontSize: moderateScale(12),
    color: "#808080",
  },
  moreBtn: {
    marginLeft: "auto",
  },
});
