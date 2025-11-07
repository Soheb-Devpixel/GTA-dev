import React, { useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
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

export default function PostDetailsPage() {
  const params = useLocalSearchParams();

  // ✅ Parse safely
  const authorName = (params.authorName as string) || "Unknown";
  const timeAgo = (params.timeAgo as string) || "";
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

  // ✅ Handlers
  const handleScroll = (event: any) => {
    const slide = Math.ceil(
      event.nativeEvent.contentOffset.x /
        event.nativeEvent.layoutMeasurement.width
    );
    if (slide !== activeIndex) setActiveIndex(slide);
  };

  const handleLike = () => {
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
    setLiked(!liked);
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
          timeAgo={timeAgo}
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
          <PostTitle text={text} />

          <PostInfoBar
            author={authorName}
            timeAgo={timeAgo}
            activities={[
              "Organizes cultural events like Dasara & Bathukamma celebrations.",
              "Provides guidance and opportunities for Telangana youth.",
              "Serves as a platform for supporting the needy in the community.",
              "Engages in collaborative projects and funding opportunities.",
            ]}
          />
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
