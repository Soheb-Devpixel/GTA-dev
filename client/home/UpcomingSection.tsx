import React, { useEffect, useState } from "react";
import { StyleSheet, View, ActivityIndicator, Text } from "react-native";
import ScrollableEvents from "@components/ui/ScrollableEvents";
import { getUpcomingEvents, Event } from "@services/eventServices";

export default function UpcomingSection() {
  const [upcoming, setUpcoming] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getUpcomingEvents();
        setUpcoming(data || []);
      } catch (err) {
        console.error("❌ Error fetching upcoming events:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#EA2934" />
        <Text style={styles.loaderText}>Loading upcoming events...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {upcoming.length > 0 ? (
        <ScrollableEvents
          events={upcoming}
          headerTitle="Upcoming Events"
          headerSubtitle="Checkout the upcoming events"
        />
      ) : (
        <Text style={styles.noEventsText}>No upcoming events available.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  loaderContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 30,
  },
  loaderText: {
    marginTop: 8,
    fontSize: 14,
    color: "#666",
  },
  noEventsText: {
    textAlign: "center",
    color: "#999",
    fontSize: 14,
    paddingVertical: 20,
  },
});
