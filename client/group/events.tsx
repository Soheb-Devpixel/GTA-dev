import React, { useEffect, useState } from "react";
import { StyleSheet, ScrollView, View } from "react-native";
import ScrollableEvents from "@components/ui/ScrollableEvents";
import SectionSeparator from "@components/ui/SectionSeparator";
import AllEvents from "./allEvents";
import { verticalScale } from "@/theme/Metrics";
import Spinner from "@components/ui/spinner";
import { fetchGroupEvents, fetchUpcomingGroupEvents } from "@/services/groupServices";

export default function EventsScreen({ groupId }: { groupId: string }) {
  const [loading, setLoading] = useState(false);
  const [featuredEvents, setFeaturedEvents] = useState<any[]>([]);
  const [allEvents, setAllEvents] = useState<any[]>([]);

  useEffect(() => {
    const getEvents = async () => {
      try {
        setLoading(true);
        const upcoming = await fetchUpcomingGroupEvents(groupId);
        const all = await fetchGroupEvents(groupId);

        setFeaturedEvents(upcoming || []);
        // console.log("upcomming    .",upcoming)
        setAllEvents(all || []);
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
      contentContainerStyle={{ paddingBottom: verticalScale(24) }}
    >
      {/* 1️⃣ Featured / Upcoming Events */}
      {featuredEvents.length > 0 && (
        <ScrollableEvents events={featuredEvents} visible hideFeature={true} />
      )}

      <SectionSeparator />

      {/* 2️⃣ All Events List */}
      <View style={styles.allEventsWrapper}>
        <AllEvents events={allEvents} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  allEventsWrapper: {
    marginTop: verticalScale(4),
  },
});
