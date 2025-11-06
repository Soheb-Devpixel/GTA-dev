import React, { useEffect, useState, useMemo } from "react";
import {
  ScrollView,
  View,
  ActivityIndicator,
  Text,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";
import { verticalScale } from "../theme/Metrics";
import ScrollableEvents from "@components/ui/ScrollableEvents";
import SectionSeparator from "@components/ui/SectionSeparator";
import Headdings from "@components/ui/headdings";
import EventListItem from "@components/ui/EventListItem";
import { getUpcomingEvents, Event } from "@services/eventServices";
import { getUserRegisteredEvents } from "@services/userGroups";

interface MyEventsProps {
  searchText: string;
}

export default function MyEvents({ searchText }: MyEventsProps) {
  const router = useRouter();
  const [upcoming, setUpcoming] = useState<Event[]>([]);
  const [registered, setRegistered] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // 🔹 Replace with actual logged-in user ID
  const userId = "user1";

  // 🔹 Fetch both registered and upcoming events
  const loadEvents = async () => {
    try {
      const [registeredData, upcomingData] = await Promise.all([
        getUserRegisteredEvents(userId),
        getUpcomingEvents(),
      ]);

      setRegistered(registeredData?.events || []);
      setUpcoming(upcomingData || []);
    } catch (err) {
      console.error("❌ Error loading MyEvents data:", err);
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

  // 🔹 Filter registered events based on parent search text
  const filteredEvents = useMemo(() => {
    if (!searchText) return registered;
    const lower = searchText.toLowerCase();
    return registered.filter(
      (e) =>
        e.eventName?.toLowerCase().includes(lower) ||
        e.venue?.toLowerCase().includes(lower) 
    );
  }, [searchText, registered]);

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
      {/* 🔹 Show upcoming events only when not searching */}
      {!searchText && upcoming.length > 0 && (
        <>
          <ScrollableEvents
            events={upcoming}
            headerTitle="Upcoming Events"
            headerSubtitle="Checkout what's coming soon"
          />
          <SectionSeparator />
        </>
      )}

      <Headdings
        title="My Registered Events"
        subtitle="Events you’ve registered for"
      />

      {/* 🔹 Empty or filtered results */}
      {filteredEvents.length === 0 ? (
        <View style={{ alignItems: "center", marginTop: 50 }}>
          <Text style={{ color: "#777", fontSize: 15 }}>
            {searchText
              ? `No results found for “${searchText}”.`
              : "You haven’t registered for any events yet."}
          </Text>
        </View>
      ) : (
        <View style={{ marginBottom: verticalScale(300) }}>
          {filteredEvents.map((event) => (
            <TouchableOpacity
              key={event.id}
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
