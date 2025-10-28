import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import SearchGroupsBar from "./SearchGroupBar";
import GroupRecommendations from "./GroupRecommendations";
import SectionSeparator from "@/components/ui/SectionSeparator";
import AllGroups from "./AllGroups";
import { verticalScale } from "@/theme/Metrics";

const dummyRecommendedGroups = [
  { name: "GTA CityName", members: 884, notifications: 0, backgroundColor: "#FFF8E1" },
  { name: "Hyderabad Fig", members: 148, notifications: 0, backgroundColor: "#FFEBEE" },
  { name: "Hyderabad Photography", members: 884, notifications: 0, backgroundColor: "#FFF8E1" },
  { name: "Hyderabad Fig", members: 148, notifications: 0, backgroundColor: "#FFEBEE" },
  { name: "Hyderabad Fig", members: 148, notifications: 0, backgroundColor: "#FFEBEE" },
  { name: "Hyderabad Photography", members: 884, notifications: 0, backgroundColor: "#FFF8E1" },
  { name: "Hyderabad Fig", members: 148, notifications: 0, backgroundColor: "#FFEBEE" },

];

export default function ExploreGroupsSection() {
  return (
    <View style={styles.container}>
      {/* Sticky Search Bar */}
      <View style={styles.stickyHeader}>
        <SearchGroupsBar />
      </View>

      {/* Scrollable Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <GroupRecommendations groups={dummyRecommendedGroups} />
        <SectionSeparator />
        <AllGroups />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  stickyHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: "#FFFFFF",
  },
  scrollContainer: {
    paddingTop: verticalScale(80), // leave space for sticky bar
    // paddingBottom: verticalScale(100),
  },
});
