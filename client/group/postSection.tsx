import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import TrendingPost, { Post } from "@/components/ui/TrendingPost";
import Headdings from "@/components/ui/headdings";
import ScrollableTabs from "@/components/ui/scrollableTabs";
import {
  horizontalScale,
  verticalScale,
} from "@/theme/Metrics";

interface PostsSectionProps {
  oldestPosts: Post[];
  recentPosts: Post[];
  mostLiked: Post[];
  trendingPosts: Post[];
  defaultTab?: string;     // ✅ NEW — allows ActivityScreen to control initial tab
  newPostCount?: number;   // ✅ NEW — detects when a new post is added
}

export default function PostsSection({
  oldestPosts,
  recentPosts,
  mostLiked,
  trendingPosts,
  defaultTab = "Recent",
  newPostCount,
}: PostsSectionProps) {
  const tabs = ["Recent", "Trending Now", "Oldest First", "Most Liked"];

  const [selectedTab, setSelectedTab] = useState(
    tabs.indexOf(defaultTab) !== -1 ? tabs.indexOf(defaultTab) : 0
  );

  const postTypes = [recentPosts, trendingPosts, oldestPosts, mostLiked];
  const [selectedPostType, setSelectedPostType] = useState(
    postTypes[selectedTab]
  );

  // ✅ Switch automatically to Recent tab when new post is added
  useEffect(() => {
    if (newPostCount) {
      setSelectedTab(0);
      setSelectedPostType(recentPosts);
    }
  }, [newPostCount, recentPosts]);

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
      <Headdings title="Posts" subtitle="Explore what’s happening" />

      {/* Tabs */}
      <ScrollableTabs
        tabs={tabs}
        defaultIndex={selectedTab}
        onTabChange={handleTabChange}
      />

      {/* Post List */}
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
