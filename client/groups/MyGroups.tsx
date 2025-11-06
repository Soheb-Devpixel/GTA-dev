import React, { useEffect, useState, useMemo } from "react";
import {
  ScrollView,
  View,
  ActivityIndicator,
  Text,
  RefreshControl,
  TouchableOpacity,
} from "react-native";
import { verticalScale } from "../theme/Metrics";
import SectionSeparator from "@components/ui/SectionSeparator";
import Headdings from "@/components/ui/headdings";
import EventListItem from "@/components/ui/EventListItem";
import EmptyState from "@/components/ui/EmtyState";
import emptyBox from "@/assets/images/empty-box.png";

import { getUserSavedEvents } from "@services/userGroups";
import { useRouter } from "expo-router";
import { Event } from "@services/eventServices";
import { useAuth } from "@/contexts/AuthContext"; // ✅ using AuthContext

interface SavedEventsProps {
  searchText: string;
}

export default function SavedEvents({ searchText }: SavedEventsProps) {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth(); // ✅ get current Firebase user
  const [saved, setSaved] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // ✅ Load saved events when user logs in
  const loadEvents = async () => {
    if (!user) return; // skip fetch if user not logged in
    try {
      const savedData = await getUserSavedEvents(user.uid); // use logged-in userId
      setSaved(savedData?.events || []);
    } catch (err) {
      console.error("❌ Error loading SavedEvents:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (!user) {
      setLoading(false); // stop spinner if not logged in
      return;
    }
    loadEvents();
  }, [user]);

  // ✅ Pull-to-refresh
  const onRefresh = async () => {
    setRefreshing(true);
    await loadEvents();
  };

  // ✅ Filter saved events based on search text
  const filteredEvents = useMemo(() => {
    if (!searchText) return saved;
    const lower = searchText.toLowerCase();
    return saved.filter(
      (e) =>
        e.eventName?.toLowerCase().includes(lower) ||
        e.venue?.toLowerCase().includes(lower)
    );
  }, [searchText, saved]);

  // ✅ Auth not ready yet
  if (authLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#EA2934" />
      </View>
    );
  }

  // ✅ Not logged in → show EmptyState
  if (!user) {
    return (
      <EmptyState
        title="You're not logged in"
        subtitle="Please login to view your joined and favorite groups."
        highlightText="Login"
        onHighlightPress={() => router.push("/auth/Login")} // update navigation
        image={emptyBox}
        gap={50}
      />
    );
  }

  // ✅ Normal loading state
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
      <Headdings
        title="Your Saved Events"
        subtitle="All events you’ve bookmarked for later"
      />

      <SectionSeparator />

      {/* ✅ Empty or filtered results */}
      {filteredEvents.length === 0 ? (
        <View style={{ alignItems: "center", marginTop: 50 }}>
          <Text style={{ color: "#777", fontSize: 15 }}>
            {searchText
              ? `No results found for “${searchText}”.`
              : "You haven’t saved any events yet."}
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
