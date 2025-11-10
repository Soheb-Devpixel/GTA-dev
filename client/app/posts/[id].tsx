import React, { useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "@/theme/Metrics";

import {
  PostHeader,
  PostImageSlider,
  PostTitle,
  PostInfoBar,
  PostStickyBar,
  PostCommentInput,
  PostCommentsModal,
} from "./components";

import { likePost, unlikePost } from "@services/postServices";

export default function PostDetailsPage() {
  const params = useLocalSearchParams();

  // ✅ Parse safely
  const postId = params.id as string;
  const userId = params.authorId as string;
  console.log('postid,userid',postId,userId);
  const authorName = (params.authorName as string) || "Unknown";
  const postedDate = (params.postedDate as string) || "";
  const title = (params.title as string) || "Title";
  const text = (params.text as string) || "";
  const likes = Number(params.likes ?? 0);
  const commentsCount = Number(params.commentsCount ?? 0);
  const profileImage = (params.profileImage as string) || "";

  let images: string[] = [];
  try {
    images = params.images ? JSON.parse(params.images as string) : [];
  } catch {
    images = [];
  }

  // ✅ State
  const [likeCount, setLikeCount] = useState(likes);
  const [liked, setLiked] = useState(false);
  const [commentCount, setCommentCount] = useState(commentsCount);
  const [isCommentsVisible, setCommentsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [comments, setComments] = useState<
    { id: string; name: string; comment: string }[]
  >([]);
  const [commentValue, setCommentValue] = useState("");
  const [loadingLike, setLoadingLike] = useState(false);

  // ✅ Handlers
  const handleScroll = (event: any) => {
    const slide = Math.ceil(
      event.nativeEvent.contentOffset.x /
        event.nativeEvent.layoutMeasurement.width
    );
    if (slide !== activeIndex) setActiveIndex(slide);
  };

  // ✅ Like / Unlike handler with API integration
  const handleLike = async () => {
    if (loadingLike) return; // prevent spamming
    setLoadingLike(true);

    try {
      if (liked) {
        // 👎 Unlike the post
        await unlikePost(postId, userId);
        setLikeCount((prev) => Math.max(prev - 1, 0));
        setLiked(false);
      } else {
        // ❤️ Like the post
        await likePost(postId, userId);
        setLikeCount((prev) => prev + 1);
        setLiked(true);
      }
    } catch (error: any) {
      console.error("❌ handleLike error:", error);
      Alert.alert("Error", error.message || "Failed to update like status.");
    } finally {
      setLoadingLike(false);
    }
  };

  const handleCommentSubmit = () => {
    if (commentValue.trim()) {
      const newComment = {
        id: Date.now().toString(),
        name: "You",
        comment: commentValue.trim(),
      };
      setComments((prev) => [newComment, ...prev]);
      setCommentCount((prev) => prev + 1);
      setCommentValue("");
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      <View style={styles.container}>
        <PostHeader
          authorName={authorName}
          timeAgo={postedDate}
          profileImage={profileImage}
          onBack={() => router.back()}
        />

        <PostImageSlider
          images={images}
          activeIndex={activeIndex}
          onScroll={handleScroll}
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: verticalScale(140) }}
        >
          <PostTitle text={title} />

          <PostInfoBar description={text} />
        </ScrollView>

        <PostStickyBar
          likeCount={likeCount}
          liked={liked}
          commentCount={commentCount}
          onLike={handleLike}
          onComments={() => setCommentsVisible(true)}
        />

        <PostCommentInput
          value={commentValue}
          onChange={setCommentValue}
          onSubmit={handleCommentSubmit}
        />

        <PostCommentsModal
          visible={isCommentsVisible}
          count={commentCount}
          comments={comments}
          onClose={() => setCommentsVisible(false)}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
});
