import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import UpcomingEvents from "@components/ui/UpcomingEvents";
import ScrollableTabs from "@components/ui/scrollableTabs";
import TrendingPosts from "@/home/TrendingPosts";
import { verticalScale, horizontalScale } from "@/theme/Metrics";
import SectionSeparator from "@components/ui/SectionSeparator";
import ScrollableEvents from "@components/ui/ScrollableEvents";
import PostsSection from "./postSection";
type ActivityScreenProps = {
  posts?: any[];
  groupId:string;
};
export default function ActivityScreen({ posts = [], groupId }: ActivityScreenProps) {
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
    {
      id: 2,
      image: require("@/assets/images/gta1.jpg"),
      title: "World Mega Convention 2025",
      venue: "Akshaya Convention",
      location: "Hyderabad",
      date: "27 & 28 Dec, 2025",
      isRegistered: false,
      isSaved: false,
      attendees: 321,
    },
    {
      id: 3,
      image: require("@/assets/images/gta1.jpg"),
      title: "World Mega Convention 2025",
      venue: "Akshaya Convention",
      location: "Hyderabad",
      date: "27 & 28 Dec, 2025",
      isRegistered: false,
      isSaved: false,
      attendees: 321,
    },
    {
      id: 4,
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
  const trendingPosts2 = [
    {
      id: 1,
      authorName: "Abhi Kankanala",
      timeAgo: "2d ago",
      text: "Volleyball is rising, and so are we. Let’s fly!",
      thumbnail: require("@/assets/images/gta3.jpg"),
      likes: 12,
      comments: 4,
    },
    {
      id: 6,
      authorName: "Abhi Kankanala",
      timeAgo: "2d ago",
      text: "Volleyball is rising, and so are we. Let’s fly!",
      thumbnail: require("@/assets/images/gta3.jpg"),
      likes: 12,
      comments: 4,
    },
    {
      id: 7,
      authorName: "Abhi Kankanala",
      timeAgo: "2d ago",
      text: "Volleyball is rising, and so are we. Let’s fly!",
      thumbnail: require("@/assets/images/gta3.jpg"),
      likes: 12,
      comments: 4,
    },
    {
      id: 8 ,
      authorName: "Abhi Kankanala",
      timeAgo: "2d ago",
      text: "Volleyball is rising, and so are we. Let’s fly!",
      thumbnail: require("@/assets/images/gta3.jpg"),
      likes: 12,
      comments: 4,
    },
    {
      id: 2,
      authorName: "Sharvil Kotian",
      timeAgo: "6d ago",
      text:
        "First time trying volleyball, & I’m hooked. Joined the event for the first time!",
      likes: 2,
      comments: 1,
    },
    {
      id: 3,
      authorName: "Naresh Daravath",
      timeAgo: "1d ago",
      text:
        "First time trying volleyball, & I’m hooked. Joined the event for the first time!",

      likes: 2,
      comments: 1,
    },
  ];

  const filterTabs = ["Recent", "Trending Now", "Oldest First" ]
  
  const recentPosts = [...posts, ...trendingPosts2];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: verticalScale(32) }}
    >
      {/* 1️⃣ Upcoming Events */}
      <ScrollableEvents events={events} visible hideFeature={ true }/>

      <SectionSeparator />

      {/* 2️⃣ Posts Section */}
      <PostsSection recentPosts={recentPosts} mostLiked={trendingPosts} oldestPosts={trendingPosts2} trendingPosts={trendingPosts}  defaultTab="Recent"  groupId={groupId}  // ✅ always go to Recent when posts update
  newPostCount={posts.length} />
      
    </ScrollView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  postsSection: {
    // paddingHorizontal: horizontalScale(16),
    // marginTop: verticalScale(12),
  },
  scrollTabs: {
    // paddingHorizontal: horizontalScale(16),
    // marginTop: verticalScale(6),
    // marginBottom: verticalScale(8),
  },
  postsList: {
    // paddingHorizontal: horizontalScale(16),
  },
});
