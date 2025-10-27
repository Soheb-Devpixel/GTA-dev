import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import UpcomingEvents from "@components/ui/UpcomingEvents";
import ScrollableTabs from "@components/ui/scrollableTabs";
import TrendingPosts from "@/home/TrendingPosts";
import { verticalScale, horizontalScale } from "@/theme/Metrics";

export default function ActivityScreen() {
  // 🔹 Sample data (you can replace with real data or props)
  const events = [
    {
      id: 1,
      image: require("@/assets/images/gta1.jpg"),
      title: "World Mega Convention 2025",
      venue: "Akshaya Convention",
      location: "Hyderabad",
      date: "27 & 28 Dec, 2025",
      isRegistered: false,
      isSaved: false,
      attendees: 321,
    },
  ];

  const trendingPosts = [
    {
      id: 1,
      authorName: "Abhi Kankanala",
      timeAgo: "2d ago",
      text: "Urgent! Can somebody suggest a good heart doctor in Hyderabad for my 85-year-old father?",
      likes: 12,
      comments: 4,
      thumbnail: require("@/assets/images/gta2.jpeg"),
    },
    {
      id: 2,
      authorName: "Sharvil Kotian",
      timeAgo: "6d ago",
      text: "Volleyball is rising, and so are we. Let’s fly!",
      likes: 2,
      comments: 1,
    },
  ];

  const filterTabs = ["Recent", "Trending Now", "Oldest First" ]
  

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: verticalScale(32) }}
    >
      {/* 1️⃣ Upcoming Events */}
      <UpcomingEvents events={events} visible />

      {/* 2️⃣ Posts Section */}
      <View style={styles.postsSection}>
        <TrendingPosts
          posts={trendingPosts}
          title="Posts"
          subtitle="Explore the latest updates"
        />
      </View>

      {/* 3️⃣ Scrollable Tabs Below Header */}
      <View style={styles.scrollTabs}>
        <ScrollableTabs tabs={filterTabs} defaultIndex={0} />
      </View>

      {/* 4️⃣ Posts List */}
      <View style={styles.postsList}>
        <TrendingPosts posts={trendingPosts} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  postsSection: {
    paddingHorizontal: horizontalScale(16),
    marginTop: verticalScale(12),
  },
  scrollTabs: {
    paddingHorizontal: horizontalScale(16),
    marginTop: verticalScale(6),
    marginBottom: verticalScale(8),
  },
  postsList: {
    paddingHorizontal: horizontalScale(16),
  },
});
