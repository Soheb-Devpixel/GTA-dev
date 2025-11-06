import EventListItem from "@/components/ui/EventListItem";
import Headdings from "@/components/ui/headdings";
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
import { getUserSavedEvents } from "@services/userGroups";
import { useRouter } from "expo-router";
import { Event } from "@services/eventServices";

interface SavedEventsProps {
  searchText: string;
}

export default function SavedEvents({ searchText }: SavedEventsProps) {
  const router = useRouter();
  const [saved, setSaved] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // 🔹 Replace this with actual logged-in user's ID
  const userId = "user1";

  // 🔹 Load saved events
  const loadEvents = async () => {
    try {
      const savedData = await getUserSavedEvents(userId);
      setSaved(savedData?.events || []);
    } catch (err) {
      console.error("❌ Error loading SavedEvents:", err);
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

  // 🔹 Filter saved events based on search text
  const filteredEvents = useMemo(() => {
    if (!searchText) return saved;
    const lower = searchText.toLowerCase();
    return saved.filter(
      (e) =>
        e.eventName?.toLowerCase().includes(lower) ||
        e.venue?.toLowerCase().includes(lower) 
    );
  }, [searchText, saved]);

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

      {/* 🔹 Empty or filtered results */}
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
