import React from "react";
import { View, StyleSheet } from "react-native";
import Headdings from "@/components/ui/headdings";
import EventListItem from "@/components/ui/EventListItem";
import { verticalScale } from "@/theme/Metrics";
import { Event } from "@services/eventServices";

interface AllEventsProps {
  events: Event[];
}

export default function AllEvents({ events }: AllEventsProps) {
  // console.log("frrom the events",events[0].coverImageUrl)
  return (
    <View style={styles.container}>
      {/* Header */}
      <Headdings title="All Events" subtitle="Lorem ipsum lorem ipsum" />

      {/* Events List */}

      <View style={styles.listContainer}>
        {events.map((item) => (
          <EventListItem key={item.id} {...item} />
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
