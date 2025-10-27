import React from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import UpcomingEvents from "@/components/ui/UpcomingEvents";
import TrendingPosts from "@/home/TrendingPosts";
import ScrollableTabs from "@/components/ui/scrollableTabs";
import { verticalScale, horizontalScale } from "@/theme/Metrics";

const events = [
  { id: 1, image: require("@/assets/images/gta1.jpg"), title: "World Mega Convention 2025", venue: "Akshaya Convention", location: "Hyderabad", date: "27 & 28 Dec, 2025", isRegistered: false, isSaved: false, attendees: 150 },
  { id: 2, image: require("@/assets/images/gta2.jpeg"), title: "Global Innovation Summit 2026", venue: "Tech Park", location: "Bangalore", date: "27 & 28 Dec, 2025", isRegistered: false, isSaved: false, attendees: 150 },
];

const trendingPosts = [
  { id: 1, authorName: "Abhi Kankanala", timeAgo: "2d ago", text: "Volleyball is rising, and so are we. Let’s fly!", thumbnail: require("@/assets/images/gta3.jpg"), likes: 12, comments: 4 },
  { id: 2, authorName: "Sharvil Kotian", timeAgo: "6d ago", text: "First time trying volleyball, & I’m hooked!", likes: 2, comments: 1 },
];

export default function GroupActivity() {
  return (
    <ScrollView style={styles.page} showsVerticalScrollIndicator={false}>
      <UpcomingEvents events={events} visible />

      <View style={styles.section}>
        <TrendingPosts posts={trendingPosts} title="Posts" subtitle="Explore the latest updates" />
        
      </View>

      <View style={[styles.section, { paddingTop: 0 }]}>
        <ScrollableTabs
          tabs={["Recent", "Trending Now", "Oldest First"]}
          defaultIndex={0}
          onTabChange={(i) => console.log("Tab changed:", i)}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#fff",
  },
  section: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(8),
  },
});
