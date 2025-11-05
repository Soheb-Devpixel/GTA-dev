import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import GroupListItem from "@/components/ui/GroupItem";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Group {
  id: string;
  groupName: string;
  membersCount: number;
  eventsCount: number;
  visibility: "public" | "private";
  notifications?: number;
}

interface AllGroupsProps {
  groups: Group[];
}

export default function AllGroups({ groups }: AllGroupsProps) {
  const router = useRouter();

  // ✅ handlePress in parent
  const handlePress = (groupId: string) => {
    router.push({
      pathname: "/group_screens/[group]",
      params: { group: groupId },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>All Groups ({groups.length})</Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {groups.map((group, index) => (
          <View key={group.id || index}>
            <GroupListItem
              id={group.id}
              name={group.groupName}
              members={group.membersCount}
              events={group.eventsCount}
              type={group.visibility}
              notificationCount={group.notifications}
              onPress={() => handlePress(group.id)} // 👈 handled here
            />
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
    backgroundColor: "#FFFFFF",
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
    marginLeft: horizontalScale(72),
    marginRight: horizontalScale(16),
  },
});
