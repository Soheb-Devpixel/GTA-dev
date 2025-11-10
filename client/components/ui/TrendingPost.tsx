import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "@/theme/Metrics";

export type Post = {
  postId: string;
  description: string;
  photos?: string[];
  likes: number;
  comments: number;
  title?: string;
  postedDate : string;
  timeAgo?: string;
  // ✅ structured postedBy object
  postedBy: {
    userId: string;
    userName: string;
    userImage?: string;
  };
};

type TrendingPostProps = {
  post: Post;
};

export default function TrendingPost({ post }: TrendingPostProps) {
  const handlePress = () => {
    router.push({
      pathname: "../posts/[id]",
      params: {
        id: post.postId,
        authorId: post.postedBy?.userId,
        authorName: post.postedBy?.userName,
        authorImage: post.postedBy?.userImage,
        postedDate: post.postedDate,
        timeAgo: post.timeAgo,
        title: post.title,
        text: post.description,
        images: JSON.stringify(post.photos || []),
        likes: String(post.likes),
        commentsCount: String(post.comments),
      },
    });
  };

  const hasImages = (post.photos?.length ?? 0) > 0;
  const imageSource = hasImages ? { uri: post.photos?.[0] as string } : null;
  const extraImagesCount = hasImages ? (post.photos?.length ?? 0) - 1 : 0;

  const hasProfile = !!post.postedBy?.userImage;
  console.log('formatted date:',post.postedDate);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={handlePress}
      style={styles.postCard}
    >
      {/* 🧩 Top Row — Author + Time */}
      <View style={styles.metaRow}>
        <View style={styles.metaLeft}>
          {hasProfile ? (
            <Image
              source={{ uri: post.postedBy.userImage! }}
              style={styles.avatarImage}
            />
          ) : (
            <View style={styles.avatarPlaceholder}>
              <MaterialIcons name="person" size={18} color="#fff" />
            </View>
          )}

          <Text style={styles.author} numberOfLines={1}>
            {post.postedBy?.userName || "Unknown User"}
          </Text>
        </View>
        <Text style={styles.time}>{post.timeAgo}</Text>
      </View>

      {/* 🧩 Body Row */}
      <View style={styles.bodyRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.postText}>{post.title}</Text>

          {/* ✨ Short description preview */}
          {post.description ? (
            <Text style={styles.postDescription} numberOfLines={2}>
              {post.description}
            </Text>
          ) : null}

          {/* ❤️ Likes / 💬 Comments */}
          <View style={styles.actionsRow}>
            <View style={styles.actionGroup}>
              <Text style={styles.likes}>{post.likes}</Text>
              <MaterialIcons
                name="favorite-border"
                size={16}
                color="#E53935"
              />
            </View>
            <View style={styles.actionGroup}>
              <Text style={styles.comments}>{post.comments}</Text>
              <MaterialIcons
                name="chat-bubble-outline"
                size={16}
                color="#F2C200"
              />
            </View>
          </View>
        </View>

        {/* 📸 Thumbnail */}
        {imageSource && (
          <View style={styles.imageWrapper}>
            <Image source={imageSource} style={styles.thumb} resizeMode="cover" />
            {extraImagesCount > 0 && (
              <View style={styles.overlay}>
                <Text style={styles.overlayText}>+{extraImagesCount}</Text>
              </View>
            )}
          </View>
        )}
      </View>

      <View style={styles.divider} />
    </TouchableOpacity>
  );
}

const AVATAR_SIZE = moderateScale(28);
const THUMB = {
  w: horizontalScale(80),
  h: verticalScale(72),
};

const styles = StyleSheet.create({
  postCard: {
    paddingTop: verticalScale(10),
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  metaLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(8),
    flexShrink: 1,
  },
  avatarImage: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: "#E0E0E0",
  },
  avatarPlaceholder: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    backgroundColor: "#6C8EF5",
    alignItems: "center",
    justifyContent: "center",
  },
  author: {
    fontSize: moderateScale(14),
    fontWeight: "700",
    color: "#1C1C1E",
    maxWidth: "75%",
  },
  time: {
    fontSize: moderateScale(12),
    color: "#8E8E93",
  },
  bodyRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: verticalScale(8),
    gap: horizontalScale(12),
  },
  postText: {
    fontSize: moderateScale(16),
    lineHeight: moderateScale(21),
    color: "#1C1C1E",
  },
  postDescription: {
    fontSize: moderateScale(13),
    lineHeight: moderateScale(18),
    color: "#4A4A4A",
    marginTop: verticalScale(4),
  },
  imageWrapper: { position: "relative" },
  thumb: {
    width: THUMB.w,
    height: THUMB.h,
    borderRadius: moderateScale(8),
  },
  overlay: {
    position: "absolute",
    bottom: 4,
    right: 4,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  overlayText: {
    color: "#fff",
    fontSize: moderateScale(12),
    fontWeight: "600",
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(16),
    marginTop: verticalScale(10),
  },
  actionGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(4),
  },
  likes: {
    color: "#E53935",
    fontSize: moderateScale(13),
    fontWeight: "700",
  },
  comments: {
    color: "#F2C200",
    fontSize: moderateScale(13),
    fontWeight: "700",
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E5E5EA",
    marginTop: verticalScale(8),
  },
});
