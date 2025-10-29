import React, { useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import TrendingPost, { Post } from "@/components/ui/TrendingPost";
import Headdings from "@/components/ui/headdings";
import ScrollableTabs from "@/components/ui/scrollableTabs";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "@/theme/Metrics";

interface PostsSectionProps {
  oldestPosts: Post[];
  recentPosts: Post[];
  mostLiked: Post[];
  trendingPosts: Post[];
}

export default function PostsSection({
  oldestPosts,
  recentPosts,
  mostLiked,
  trendingPosts,
}: PostsSectionProps) {
  const [selectedTab, setSelectedTab] = useState(0);
  const postTypes = [recentPosts, trendingPosts, oldestPosts, mostLiked];
  const [selectedPostType, setSelectedPostType] = useState(postTypes[0]);

  const tabs = ["Recent", "Trending Now", "Oldest First", "Most Liked"];

  const handleTabChange = (index: number) => {
    setSelectedTab(index);
    setSelectedPostType(postTypes[index]);
  };

  const handlePostPress = (post: Post) => {
    console.log("📰 Open post:", post);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <Headdings title="Posts" subtitle="Lorem ipsum orem ipsum lorem ipsum" />

      {/* Tabs */}
      <ScrollableTabs
        tabs={tabs}
        defaultIndex={selectedTab}
        onTabChange={handleTabChange}
      />

      {/* Post List (non-virtualized) */}
      <ScrollView
        nestedScrollEnabled={true}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {selectedPostType.map((post) => (
          <TrendingPost key={post.id} post={post} onPress={handlePostPress} />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    flex: 1,
    paddingBottom: verticalScale(60),
  },
  listContent: {
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(16),
  },
});
