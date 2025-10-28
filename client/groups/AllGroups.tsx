import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import GroupListItem from "@/components/ui/GroupItem";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

const dummyGroups = [
  {
    name: "GTA Global",
    members: 148,
    events: 2,
    type: "public",
  },
  {
    name: "GTA CityName",
    members: 148,
    events: 2,
    type: "public",
    notificationCount: 55,
    isFavorite: true,
  },
  {
    name: "GTA Global",
    members: 148,
    events: 2,
    type: "private",
  },
  {
    name: "GTA CityName",
    members: 148,
    events: 2,
    type: "public",
  },
  {
    name: "GTA Global",
    members: 148,
    events: 2,
    type: "private",
  },
  {
    name: "GTA CityName",
    members: 148,
    events: 2,
    type: "public",
  },
  {
    name: "GTA Global",
    members: 148,
    events: 2,
    type: "private",
  },
  {
    name: "GTA CityName",
    members: 148,
    events: 2,
    type: "public",
    notificationCount: 112,
  },
];

export default function AllGroups() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.headerText}>All Groups ({dummyGroups.length})</Text>

      {/* Scrollable List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {dummyGroups.map((group, index) => (
          <View key={index}>
            <GroupListItem
              name={group.name}
              members={group.members}
              events={group.events}
              type={group.type as "public" | "private"}
              notificationCount={group.notificationCount}
              isFavorite={group.isFavorite}
              onPress={() => console.log("Tapped:", group.name)}
            />
            {/* thin divider between items */}
            {index !== dummyGroups.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF", // White background to match screenshot
    paddingTop: verticalScale(12),
  },
  headerText: {
    fontSize: moderateScale(18),
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: verticalScale(8),
    paddingHorizontal: horizontalScale(16),
  },
  scrollContainer: {
    paddingBottom: verticalScale(80),
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E5E5",
    marginLeft: horizontalScale(72), // aligns with group icon start
    marginRight: horizontalScale(16),
  },
});
