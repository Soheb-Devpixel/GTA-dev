import React, { useEffect, useState, useMemo } from "react";
import {
  ScrollView,
  TouchableOpacity,
  View,
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  Text,
} from "react-native";
import { useRouter } from "expo-router";
import { verticalScale, horizontalScale } from "../theme/Metrics";
import ScrollableEvents from "@components/ui/ScrollableEvents";
import SectionSeparator from "@components/ui/SectionSeparator";
import Headdings from "@components/ui/headdings";
import SearchBar from "@/components/ui/SearchBar";
import EventListItem from "@components/ui/EventListItem";
import EmptyState from "@/components/ui/EmtyState";
import emptyBox from "@/assets/images/empty-box.png";

import { fetchEvents, getUpcomingEvents, Event } from "@services/eventServices";

export default function Explore() {
  const router = useRouter();
  const [searchText, setSearchText] = useState("");
  const [events, setEvents] = useState<Event[]>([]);
  const [upcoming, setUpcoming] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // ✅ Fetch events
  const loadEvents = async () => {
    try {
      const [allData, upcomingData] = await Promise.all([
        fetchEvents(),
        getUpcomingEvents(),
      ]);
      setEvents(allData || []);
      setUpcoming(upcomingData || []);
    } catch (err) {
      console.error("❌ Error loading events:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  // ✅ Pull-to-refresh
  const onRefresh = async () => {
    setRefreshing(true);
    await loadEvents();
  };

  // ✅ Filter events based on search text
  const filteredEvents = useMemo(() => {
    if (!searchText) return events;
    const lower = searchText.toLowerCase();
    return events.filter(
      (e) =>
        e.eventName?.toLowerCase().includes(lower) ||
        e.venue?.toLowerCase().includes(lower)
    );
  }, [searchText, events]);

  // ✅ Loading spinner
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#EA2934" />
      </View>
    );
  }

  return (
    <ScrollView
      contentContainerStyle={{ flexGrow: 1 }}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      {/* 🔍 Local Search Bar */}
      <View style={styles.searchRow}>
        <SearchBar
          placeholder="Search events..."
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>
      <SectionSeparator />

      {/* 🔹 Recommended Events */}
      {!searchText && upcoming.length > 0 && (
        <>
          <ScrollableEvents
            events={upcoming}
            headerTitle="Recommended Events"
            headerSubtitle="Based on your locations and interests"
          />
          <SectionSeparator />
        </>
      )}

      {/* 🔹 All Events Section */}
      <Headdings title="All Events" subtitle="Explore all available events" />
      <View style={styles.dividerLine} />

      {/* ✅ Empty or Filtered Results */}
      {filteredEvents.length === 0 ? (
        <EmptyState
          title={searchText ? "No results found" : "No events available"}
          subtitle={
            searchText
              ? "Try searching with different keywords."
              : "Currently, there are no events to display."
          }
          image={emptyBox}
          gap={40}
        />
      ) : (
        <View style={{ marginBottom: verticalScale(300) }}>
          {filteredEvents.map((event) => (
            <TouchableOpacity
              key={event.id || event.eventName}
              onPress={() =>
                router.push({
                  pathname: "/event-details/[id]",
                  params: {
                    id: event.id ?? "",
                    event: JSON.stringify(event),
                  },
                })
              }
            >
              <EventListItem {...event} />
            </TouchableOpacity>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  searchRow: {
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(10),
    marginTop: verticalScale(5),
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  dividerLine: {
    height: 1,
    backgroundColor: "#D7D7D7",
    marginTop: verticalScale(8),
    marginBottom: verticalScale(10),
    marginHorizontal: 16,
  },
});
