import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import GroupListItem from "@/components/ui/GroupItem";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import { Group } from "@/services/groupServices";

// const dummyGroups = [
//   {
//     name: "GTA Global",
//     members: 148,
//     events: 2,
//     type: "public",
//   },
//   {
//     name: "GTA CityName",
//     members: 148,
//     events: 2,
//     type: "public",
//     notificationCount: 55,
//     isFavorite: true,
//   },
//   {
//     name: "GTA Global",
//     members: 148,
//     events: 2,
//     type: "private",
//   },
//   {
//     name: "GTA CityName",
//     members: 148,
//     events: 2,
//     type: "public",
//   },
//   {
//     name: "GTA Global",
//     members: 148,
//     events: 2,
//     type: "private",
//   },
//   {
//     name: "GTA CityName",
//     members: 148,
//     events: 2,
//     type: "public",
//   },
//   {
//     name: "GTA Global",
//     members: 148,
//     events: 2,
//     type: "private",
//   },
//   {
//     name: "GTA CityName",
//     members: 148,
//     events: 2,
//     type: "public",
//     notificationCount: 112,
//   },
// ];
interface AllGroupsProps{
  groups:Group[]
}

export default function AllGroups({groups}:AllGroupsProps) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.headerText}>All Groups ({groups.length})</Text>

      {/* Scrollable List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {groups.map((group, index) => (
          <View key={index}>
            <GroupListItem
              name={group.groupName}
              members={group.membersCount}
              events={group.eventsCount}
              type={group.visibility as "public" | "private"}
              notificationCount={group.notifications}
              onPress={() => console.log("Tapped:", group.groupName)}
            />
            {/* thin divider between items */}
            {index !== groups.length - 1 && <View style={styles.divider} />}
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
