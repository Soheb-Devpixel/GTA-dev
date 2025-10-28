import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import GroupListItem from "@/components/ui/GroupItem"; 
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

const favoriteGroups = [
  {
    name: "GTA Sports",
    members: 148,
    events: 2,
    notificationCount: 112,
    isFavorite: true,
  },
  {
    name: "GTA CityName",
    members: 148,
    events: 2,
    notificationCount: 1,
    isFavorite: true,
  },
  {
    name: "GTA CityName",
    members: 148,
    events: 2,
    notificationCount: 73,
    isFavorite: true,
  },
];

export default function MyFavorites() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>My Favorites</Text>
        <Text style={styles.subtitle}>Based on your locations and interests</Text>
      </View>

      {/* Favorites list */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {favoriteGroups.map((group, index) => (
          <View key={index}>
            <GroupListItem
              name={group.name}
              members={group.members}
              events={group.events}
              notificationCount={group.notificationCount}
              isFavorite={group.isFavorite}
              onPress={() => console.log("Tapped:", group.name)}
            />
            {/* Divider */}
            {index !== favoriteGroups.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFFFFF",
    paddingTop: verticalScale(12),
  },
  header: {
    paddingHorizontal: horizontalScale(16),
    marginBottom: verticalScale(12),
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: "#1A1A1A",
  },
  subtitle: {
    fontSize: moderateScale(13),
    color: "#8E8E93",
    marginTop: verticalScale(4),
  },
  scrollContainer: {
    paddingBottom: verticalScale(60),
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E5E5",
    marginLeft: horizontalScale(72),
    marginRight: horizontalScale(16),
  },
});
