import React, { useEffect, useState, useMemo } from "react";
import {
  ScrollView,
  View,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  StyleSheet,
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

import { getUpcomingEvents, Event } from "@services/eventServices";
import { getUserRegisteredEvents } from "@services/userGroups";
import { useAuth } from "@/contexts/AuthContext";

export default function MyEvents() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [searchText, setSearchText] = useState("");
  const [upcoming, setUpcoming] = useState<Event[]>([]);
  const [registered, setRegistered] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // ✅ Fetch both registered + upcoming events
  const loadEvents = async () => {
    try {
      const [registeredData, upcomingData] = await Promise.all([
        user ? getUserRegisteredEvents(user.uid) : Promise.resolve({ events: [] }),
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
  }, [user]);

  // ✅ Pull-to-refresh
  const onRefresh = async () => {
    setRefreshing(true);
    await loadEvents();
  };

  // ✅ Filter user-registered events based on search text
  const filteredEvents = useMemo(() => {
    if (!searchText) return registered;
    const lower = searchText.toLowerCase();
    return registered.filter(
      (e) =>
        e.eventName?.toLowerCase().includes(lower) ||
        e.venue?.toLowerCase().includes(lower)
    );
  }, [searchText, registered]);

  // ✅ Auth loading spinner
  if (authLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#EA2934" />
      </View>
    );
  }

  // ✅ Loading events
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
          placeholder="Search your registered events..."
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>
      <SectionSeparator />

      {/* 🔹 Always show upcoming events */}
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

      {/* 🔹 Registered Events Section */}
      <Headdings
        title="My Registered Events"
        subtitle="Events you’ve registered for"
      />
      <View style={styles.dividerLine} />

      {/* ✅ If user not logged in → show EmptyState after heading */}
      {!user ? (
        <EmptyState
          title="You're not logged in"
          subtitle="Please login to view your joined and registered events."
          highlightText="Login"
          onHighlightPress={() => router.push("/auth/Login")}
          image={emptyBox}
          gap={50}
        />
      ) : filteredEvents.length === 0 ? (
        <EmptyState
          title={
            searchText
              ? "No results found"
              : "You haven’t registered for any events yet"
          }
          subtitle={
            searchText
              ? "Try searching with different keywords."
              : "Your registered events will appear here once you join them."
          }
          image={emptyBox}
          gap={40}
        />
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
