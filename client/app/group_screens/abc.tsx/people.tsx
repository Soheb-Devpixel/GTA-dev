import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

const people = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  name: "User Name",
}));

export default function GroupPeople() {
  return (
    <View style={styles.page}>
      <Text style={styles.title}>Members</Text>
      <Text style={styles.subtitle}>
        Displaying all {people.length} members
      </Text>

      <FlatList
        data={people}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <View style={styles.avatar} />
            <Text style={styles.name}>{item.name}</Text>
          </View>
        )}
        contentContainerStyle={{ paddingVertical: verticalScale(8) }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: horizontalScale(16),
  },
  title: {
    fontSize: moderateScale(18),
    fontWeight: "800",
    color: "#434343",
    marginTop: verticalScale(12),
  },
  subtitle: {
    fontSize: moderateScale(13),
    color: "#8E8E93",
    marginBottom: verticalScale(12),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(10),
    borderBottomWidth: 0.5,
    borderBottomColor: "#E0E0E0",
  },
  avatar: {
    width: horizontalScale(36),
    height: horizontalScale(36),
    borderRadius: horizontalScale(18),
    backgroundColor: "#E0E0E0",
    marginRight: horizontalScale(10),
  },
  name: {
    fontSize: moderateScale(15),
    color: "#1C1C1E",
    fontWeight: "600",
  },
});
