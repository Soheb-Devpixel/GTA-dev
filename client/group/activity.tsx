import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import UpcomingEvents from "@components/ui/UpcomingEvents";
import ScrollableTabs from "@components/ui/scrollableTabs";
import TrendingPosts from "@/home/TrendingPosts";
import { verticalScale, horizontalScale } from "@/theme/Metrics";
import SectionSeparator from "@components/ui/SectionSeparator";
import ScrollableEvents from "@components/ui/ScrollableEvents";
import PostsSection from "./postSection";
import Spinner from "@components/ui/spinner";
import { fetchGroupEvents, fetchUpcomingGroupEvents } from "@services/groupServices";
type ActivityScreenProps = {
  posts?: any[];
  groupId:string;
};
export default function ActivityScreen({ posts = [], groupId }: ActivityScreenProps) {
  const [loading, setLoading] = useState(false);
  const [featuredEvents, setFeaturedEvents] = useState<any[]>([]);

  useEffect(() => {
    const getEvents = async () => {
      try {
        setLoading(true);
        const upcoming = await fetchUpcomingGroupEvents(groupId);
      

        setFeaturedEvents(upcoming || []);
        console.log(upcoming)
    
      } catch (e) {
        
        console.log("❌ Error fetching events:", e);
      } finally {
        setLoading(false);
      }
    };
    if (groupId) getEvents();
  }, [groupId]);

  if (loading) return <Spinner />;
  
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: verticalScale(32) }}
    >
      {/* 1️⃣ Upcoming Events */}
      <ScrollableEvents events={featuredEvents} visible hideFeature={ true }/>

      <SectionSeparator />

      {/* 2️⃣ Posts Section */}
      <PostsSection groupId={groupId} />
      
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
