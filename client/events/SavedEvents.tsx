import React, { useEffect, useState, useMemo } from "react";
import {
  ScrollView,
  View,
  ActivityIndicator,
  RefreshControl,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { verticalScale ,horizontalScale} from "../theme/Metrics";
import Headdings from "@/components/ui/headdings";
import EventListItem from "@/components/ui/EventListItem";
import EmptyState from "@/components/ui/EmtyState";
import emptyBox from "@/assets/images/empty-box.png";
import SearchBar from "@/components/ui/SearchBar";
import SectionSeparator from "@components/ui/SectionSeparator";

import { getUserSavedEvents } from "@services/userGroups";
import { useRouter } from "expo-router";
import { Event } from "@services/eventServices";
import { useAuth } from "@/contexts/AuthContext";


export default function SavedEvents() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [searchText, setSearchText] = useState("");
  const [saved, setSaved] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // ✅ Load saved events
  const loadEvents = async () => {
    if (!user) return;
    try {
      const savedData = await getUserSavedEvents(user.uid);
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
      setLoading(false);
      return;
    }
    loadEvents();
  }, [user]);

  // ✅ Pull-to-refresh
  const onRefresh = async () => {
    setRefreshing(true);
    await loadEvents();
  };

  // ✅ Filter logic
  const filteredEvents = useMemo(() => {
    if (!searchText) return saved;
    const lower = searchText.toLowerCase();
    return saved.filter(
      (e) =>
        e.eventName?.toLowerCase().includes(lower) ||
        e.venue?.toLowerCase().includes(lower)
    );
  }, [searchText, saved]);

  if (authLoading) {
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
          placeholder="Search saved events..."
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>
      <SectionSeparator />

      <Headdings
        title="Your Bookmarked Events"
        subtitle="All events you’ve bookmarked for later"
      />
      <View style={styles.dividerLine} />

      {/* ✅ EmptyState or List */}
      {!user ? (
        <EmptyState
          title="You're not logged in"
          subtitle="Please login to view your saved events."
          highlightText="Login"
          onHighlightPress={() => router.push("/auth/Login")}
          image={emptyBox}
          gap={50}
        />
      ) : loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#EA2934" />
        </View>
      ) : filteredEvents.length === 0 ? (
        <EmptyState
          title={searchText ? "No results found" : "You haven’t saved any events yet"}
          subtitle={
            searchText
              ? "Try searching with different keywords."
              : "Your saved events will appear here once you bookmark them."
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
                  params: { id: event.id ?? "", event: JSON.stringify(event) },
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
