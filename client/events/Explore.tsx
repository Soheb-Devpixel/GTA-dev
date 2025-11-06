import React, { useEffect, useState, useMemo } from "react";
import {
  ScrollView,
  TouchableOpacity,
  View,
  ActivityIndicator,
  Text,
  RefreshControl,
} from "react-native";
import { verticalScale } from "../theme/Metrics";
import ScrollableEvents from "@components/ui/ScrollableEvents";
import SectionSeparator from "@components/ui/SectionSeparator";
import Headdings from "@components/ui/headdings";
import EventListItem from "@components/ui/EventListItem";
import { fetchEvents, getUpcomingEvents, Event } from "@services/eventServices";
import { useRouter } from "expo-router";

export default function Explore({ searchText }: { searchText: string }) {
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);
  const [upcoming, setUpcoming] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // 🔹 Fetch events
  const loadEvents = async () => {
    try {
      const [allData, upcomingData] = await Promise.all([
        fetchEvents(),
        getUpcomingEvents(),
      ]);
      setEvents(allData);
      setUpcoming(upcomingData);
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

  // 🔹 Pull-to-refresh
  const onRefresh = async () => {
    setRefreshing(true);
    await loadEvents();
  };

  // 🔹 Filter events based on search text
  const filteredEvents = useMemo(() => {
    if (!searchText) return events;
    const lower = searchText.toLowerCase();
    return events.filter(
      (e) =>
        e.eventName?.toLowerCase().includes(lower) ||
        e.venue?.toLowerCase().includes(lower)
    );
  }, [searchText, events]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#EA2934" />
      </View>
    );
  }

  return (
    <ScrollView
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      {/* 🔹 Show upcoming events carousel only when no search is active */}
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

      <Headdings title="All Events" subtitle="Explore all available events" />

      {filteredEvents.length === 0 ? (
        <View style={{ alignItems: "center", marginTop: 50 }}>
          <Text style={{ color: "#777", fontSize: 15 }}>
            No events found for “{searchText}”.
          </Text>
        </View>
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
