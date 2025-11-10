import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import TrendingPost from "@/components/ui/TrendingPost";
import Headdings from "@/components/ui/headdings";
import Spinner from "@/components/ui/spinner";
import ScrollableTabs from "@/components/ui/scrollableTabs";
import { fetchGroupPosts } from "@services/postServices";
import { horizontalScale, verticalScale } from "@/theme/Metrics";

type PostsSectionProps = {
  groupId: string;
};

export default function PostsSection({ groupId }: PostsSectionProps) {
  const [posts, setPosts] = useState<any[]>([]);
  const [filteredPosts, setFilteredPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState(0);

  const tabs = ["Recent", "Trending Now", "Most Liked", "Oldest First"];

  // 🔹 Fetch posts from backend
  useEffect(() => {
    const loadPosts = async () => {
      try {
        setLoading(true);
        const res = await fetchGroupPosts(groupId);
        setPosts(res);
        setFilteredPosts(res);
      } catch (error) {
        console.error("❌ Error fetching group posts:", error);
      } finally {
        setLoading(false);
      }
    };
    if (groupId) loadPosts();
  }, [groupId]);

  // 🔹 Apply sorting when tab changes
  useEffect(() => {
    if (!posts.length) return;

    let sortedPosts = [...posts];

    switch (selectedTab) {
      case 0:
        sortedPosts.sort(
          (a, b) =>
            new Date(b.postedDate || 0).getTime() -
            new Date(a.postedDate || 0).getTime()
        );
        break;

      case 1:
        sortedPosts.sort(
          (a, b) => b.likes + b.comments - (a.likes + a.comments)
        );
        break;

      case 2:
        sortedPosts.sort((a, b) => b.likes - a.likes);
        break;

      case 3:
        sortedPosts.sort(
          (a, b) =>
            new Date(a.postedDate || 0).getTime() -
            new Date(b.postedDate || 0).getTime()
        );
        break;
    }

    setFilteredPosts(sortedPosts);
  }, [selectedTab, posts]);

  if (loading) return <Spinner />;

  return (
    <View style={styles.container}>
      <Headdings title="Posts" subtitle="Explore what’s happening" />

      <ScrollableTabs
        tabs={tabs}
        defaultIndex={0}
        onTabChange={(index: number) => setSelectedTab(index)}
      />

      <ScrollView
        nestedScrollEnabled
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => {
            const postedBy = post.postedBy || {};
            return (
              <TrendingPost
                key={post.postId}
                post={{
                  postId: post.postId,
                  title: post.title,
                  description: post.description,
                  photos: post.photos,
                  likes: post.likes,
                  comments: post.comments,
                  timeAgo: post.timeAgo,
                  postedDate: post.formattedDate,
                  postedBy: {
                    userId: postedBy.userId,
                    userName: postedBy.userName,
                    userImage: postedBy.userImage,
                  },
                }}
              />
            );
          })
        ) : (
          <View style={{ alignItems: "center", marginTop: verticalScale(30) }}>
            <Headdings
              title="No Posts Yet"
              subtitle="Be the first to share something!"
            />
          </View>
        )}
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
