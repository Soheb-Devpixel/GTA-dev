import React, { useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import GroupHeader from "@components/ui/groupHeader";
import Tabs from "@components/ui/Tabs";
import ActivityScreen from "../../group/activity";
import EventsScreen from "../../group/events";
import PeopleScreen from "../../group/people";
import { horizontalScale, verticalScale } from "@/theme/Metrics";

export default function Group() {
  console.log("came here ")
  const [selectedTab, setSelectedTab] = useState(0);

  const tabItems = [
    { label: "Activity" },
    { label: "Events", count: 12 },
    { label: "People", count: 120 },
  ];

  const handleTabChange = (index: number) => setSelectedTab(index);

  return (
    <View style={styles.container}>
      {/* Group Header */}
      <GroupHeader
        name="GTA Hyderabad"
        type="Public"
        image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
      />

      {/* Tabs Navigation */}
      <Tabs
        tabs={tabItems}
        defaultIndex={selectedTab}
        onTabChange={handleTabChange}
      />

      {/* Conditional Rendering of Tabs */}
      <ScrollView
        style={styles.scrollArea}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: verticalScale(50) }}
      >
        {selectedTab === 0 && <ActivityScreen />}
        {selectedTab === 1 && <EventsScreen />}
        {selectedTab === 2 && <PeopleScreen />}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollArea: {
    flex: 1,
    paddingTop: verticalScale(4),
    paddingHorizontal: horizontalScale(0),
  },
});
