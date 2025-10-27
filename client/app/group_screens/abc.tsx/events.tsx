import React from "react";
import { ScrollView, StyleSheet } from "react-native";
import UpcomingEvents from "@/components/ui/UpcomingEvents";

const events = [
  { id: 1, image: require("@/assets/images/gta1.jpg"), title: "Sports Event November", venue: "Akshaya Stadium", location: "Hyderabad", date: "Dec 27–28, 2025", isRegistered: true, isSaved: false, attendees: 321 },
  { id: 2, image: require("@/assets/images/gta2.jpeg"), title: "Global Innovation Summit", venue: "Tech Park", location: "Bangalore", date: "Jan 10, 2026", isRegistered: false, isSaved: true, attendees: 290 },
];

export default function GroupEvents() {
  return (
    <ScrollView style={styles.page} showsVerticalScrollIndicator={false}>
      <UpcomingEvents events={events} visible />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#fff" },
});
