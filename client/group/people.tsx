import React from "react";
import { View, ScrollView, StyleSheet, TextInput, Text } from "react-native";
import GroupMemberItem from "@components/ui/groupMemberItem";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import { MaterialIcons } from "@expo/vector-icons";

export default function PeopleScreen() {
  const members = [
    { id: 1, name: "Abhi Kankanala", joinedYear: "2021" },
    { id: 2, name: "Sharvil Kotian", joinedYear: "2022" },
    { id: 3, name: "Naresh Daravath", joinedYear: "2020" },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchBar}>
        <MaterialIcons name="search" size={20} color="#989898" />
        <TextInput
          placeholder="Search members"
          placeholderTextColor="#989898"
          style={styles.searchInput}
        />
      </View>

      <Text style={styles.memberCount}>
        Displaying all {members.length} members of the group
      </Text>

      {/* Member List */}
      {members.map((m) => (
        <GroupMemberItem
          key={m.id}
          name={m.name}
          joinedYear={m.joinedYear}
          onPress={() => console.log("Pressed:", m.name)}
        />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    marginHorizontal: horizontalScale(16),
    marginTop: verticalScale(12),
    borderRadius: horizontalScale(10),
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(6),
  },
  searchInput: {
    flex: 1,
    marginLeft: horizontalScale(8),
    fontSize: moderateScale(14),
    color: "#1C1C1E",
  },
  memberCount: {
    paddingHorizontal: horizontalScale(16),
    marginTop: verticalScale(8),
    marginBottom: verticalScale(4),
    fontSize: moderateScale(13),
    color: "#989898",
  },
});
