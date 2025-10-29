import React from "react";
import { StyleSheet, ScrollView, View } from "react-native";
import ScrollableEvents from "@components/ui/ScrollableEvents";
import SectionSeparator from "@components/ui/SectionSeparator";
import AllEvents from "./allEvents"; // 👈 your reusable list component
import { verticalScale } from "@/theme/Metrics";

export default function EventsScreen() {
  // Featured / carousel events
  const featuredEvents = [
    {
      id: 1,
      image: require("@/assets/images/gta1.jpg"),
      title: "Sports Event November",
      venue: "Akshaya Stadium",
      location: "Hyderabad",
      date: "Dec 27–28, 2025",
      isRegistered: false,
      isSaved: true,
      attendees: 321,
    },
    {
      id: 2,
      image: require("@/assets/images/gta2.jpeg"),
      title: "Global Innovation Summit 2026",
      venue: "Tech Park",
      location: "Bangalore",
      date: "Jan 15–16, 2026",
      isRegistered: false,
      isSaved: false,
      attendees: 512,
    },
    {
      id: 3,
      image: require("@/assets/images/gta3.jpg"),
      title: "Int. Visionary Forum",
      venue: "City Hall",
      location: "Delhi",
      date: "Feb 10, 2026",
      isRegistered: false,
      isSaved: true,
      attendees: 210,
    },
  ];

  // All events list
  const allEvents = [
    {
      id: 1,
      title: "Global Innovation Summit 2025",
      date: "27 & 28 Dec, 2025",
      time: "06:00 PM IST",
      venue: "Akshaya Convention",
      location: "Hyderabad",
      attendees: 150,
      isBookmarked: true,
    },
    {
      id: 2,
      title: "Int. Visionary Forum 2025",
      date: "27 & 28 Dec, 2025",
      time: "06:00 PM IST",
      venue: "Akshaya Convention",
      location: "Hyderabad",
      attendees: 132,
      isBookmarked: false,
    },
    {
      id: 3,
      title: "Universal Progress Expo 2025",
      date: "27 & 28 Dec, 2025",
      time: "06:00 PM IST",
      venue: "Akshaya Convention",
      location: "Hyderabad",
      attendees: 210,
      isBookmarked: true,
    },
  ];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{ paddingBottom: verticalScale(24) }}
    >
      {/* 1️⃣ Featured / Upcoming Carousel */}
      <ScrollableEvents events={featuredEvents} visible hideFeature={true} />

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
