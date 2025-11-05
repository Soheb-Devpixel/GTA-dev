import React, { useEffect, useState } from "react";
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
import { fetchEvents, Event } from "@services/eventServices";
import { useRouter } from "expo-router";

export default function Explore() {
  const router = useRouter();
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // 🔹 Fetch all events from backend
  const loadEvents = async () => {
    try {
      const data = await fetchEvents();
      setEvents(data);
      console.log("✅ Events loaded:", events);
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

  // 🔹 Pull-to-refresh handler
  const onRefresh = async () => {
    setRefreshing(true);
    await loadEvents();
  };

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
      {/* Featured Carousel */}
      {events.length > 0 && (
        <ScrollableEvents
          events={events.slice(0, 5)} // top 3 events for carousel
          headerTitle="Recommended Events"
          headerSubtitle="Based on your locations and interests"
        />
      )}

      <SectionSeparator />

      {/* List Section */}
      <Headdings
        title="All Events"
        subtitle="Explore all available events"
      />

      {/* Empty State */}
      {events.length === 0 ? (
        <View style={{ alignItems: "center", marginTop: 50 }}>
          <Text style={{ color: "#777", fontSize: 15 }}>
            No events available right now.
          </Text>
        </View>
      ) : (
        <View style={{ marginBottom: verticalScale(300) }}>
          {events.map((event) => (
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
