import React from "react";
import { View, StyleSheet } from "react-native";
import Headdings from "@/components/ui/headdings";
import EventListItem from "@/components/ui/EventListItem";
import { verticalScale } from "@/theme/Metrics";

type EventType = {
  id: number;
  title: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  attendees: number;
  isBookmarked?: boolean;
};

interface AllEventsProps {
  events: EventType[];
}

export default function AllEvents({ events }: AllEventsProps) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Headdings title="All Events" subtitle="Lorem ipsum lorem ipsum" />

      {/* Events List */}
      <View style={styles.listContainer}>
        {events.map((item) => (
          <EventListItem
            key={item.id}
            id={item.id}
            title={item.title}
            date={item.date}
            time={item.time}
            venue={item.venue}
            location={item.location}
            attendees={item.attendees}
            isSaved={item.isBookmarked}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF",
    flex: 1,
  },
  listContainer: {
    paddingBottom: verticalScale(20),
  },
});
