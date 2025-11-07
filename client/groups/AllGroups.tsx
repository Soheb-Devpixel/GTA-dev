import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import GroupListItem from "@/components/ui/GroupItem";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Group {
  groupId: string;
  groupName: string;
  membersCount: number;
  eventsCount: number;
  visibility: "public" | "private";
  notifications?: number;
  groupImageUrl?: string;
}

interface AllGroupsProps {
  groups: Group[];
}

export default function AllGroups({ groups }: AllGroupsProps) {
  const router = useRouter();

  const handlePress = (groupId: string, visibility: string) => {
    console.log("came here ")
    console.log(visibility)
    if (visibility === "public") {
      router.push({
        pathname: "/group_screens/publicGroup", // ✅ use absolute path
        params: { groupId },
      });
    } else if (visibility === "private") {
      router.push({
        pathname: "/group_screens/privateGroup", // ✅ absolute path
        params: { groupId },
      });
    }
  };


  return (
    <View style={styles.container}>
      <Text style={styles.headerText}>All Groups ({groups.length})</Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {groups.map((group, index) => (
          <View key={group.groupId || index}>
            <GroupListItem
              id={group.groupId}
              image={group.groupImageUrl}
              name={group.groupName}
              members={group.membersCount}
              events={group.eventsCount}
              type={group.visibility}
              notificationCount={group.notifications}
              onPress={() => handlePress(group.groupId, group.visibility)} // 👈 handled here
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
