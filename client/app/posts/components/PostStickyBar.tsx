import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

type PostStickyBarProps = {
  likeCount: number;
  liked: boolean;
  commentCount: number;
  onLike: () => void;
  onComments: () => void;
};

export default function PostStickyBar({ likeCount, liked, commentCount, onLike, onComments }: PostStickyBarProps) {
  return (
    <View style={styles.stickyBar}>
      <TouchableOpacity style={styles.engageBtn} onPress={onLike}>
        <Ionicons name={liked ? "heart" : "heart-outline"} size={moderateScale(20)} color="#EA2934" />
        <Text style={styles.likeText}>{likeCount} Likes</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.engageBtn} onPress={onComments}>
        <Ionicons name="chatbubble-outline" size={moderateScale(20)} color="#FFB803" />
        <Text style={styles.commentText}>{commentCount} Comments</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.engageBtn}>
        <Ionicons name="share-outline" size={moderateScale(20)} color="#000" />
        <Text style={styles.engageText}>Share</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  stickyBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: verticalScale(12),
    borderTopWidth: 0.5,
    borderTopColor: "#eee",
    backgroundColor: "#fff",
  },
  engageBtn: { flexDirection: "row", alignItems: "center", gap: horizontalScale(4) },
  engageText: { fontSize: 14, color: "#000" },
  likeText: { fontSize: 14, color: "#EA2934" },
  commentText: { fontSize: 14, color: "#FFB803" },
});
