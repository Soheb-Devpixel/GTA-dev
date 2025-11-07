import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import GroupListItem from "@/components/ui/GroupItem";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import { UserGroupItem } from "@/services/userGroups";
import { useRouter } from "expo-router";

interface UserAllGroupsProps {
  joinedGroups: UserGroupItem[];
}

export default function UserAllGroups({ joinedGroups }: UserAllGroupsProps) {
  const router = useRouter();
    
      const handlePress = (groupId: string) => {
        console.log("came here")
        
          router.push({
            pathname: "../group_screens/[group]", 
            params: { groupId: groupId }, // changed from { groupId } -> { group: groupId }
          });
        
        
      };
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerText}>My Groups ({joinedGroups.length})</Text>
        <Text style={styles.subHeaderText}>
          These are all the groups you’ve joined
        </Text>
      </View>

      {/* Group List */}
      {joinedGroups && joinedGroups.length > 0 ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          {joinedGroups.map((group, index) => (
            <View key={group.groupId || index}>
              <GroupListItem
                id={group.groupId}
                name={group.groupName}
                // members={group.membersCount || 0}
                // events={group.eventsCount || 0}
                // type={"public"} // defaulting, since you’re not using visibility here
                // notificationCount={group.notifications || 0}
                isFavorite={group.favorite || false}
                // imageUrl={group.groupImageUrl || ""}
                onPress={() => handlePress(group.groupId)} // 👈 handled here
              />
              {/* Divider */}
              {index !== joinedGroups.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>
            You haven’t joined any groups yet.
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: verticalScale(12),
  },
  header: {
    paddingHorizontal: horizontalScale(16),
    marginBottom: verticalScale(10),
  },
  headerText: {
    fontSize: moderateScale(18),
    fontWeight: "700",
    color: "#1A1A1A",
  },
  subHeaderText: {
    fontSize: moderateScale(13),
    color: "#8E8E93",
    marginTop: verticalScale(4),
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
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(40),
  },
  emptyText: {
    fontSize: moderateScale(14),
    color: "#8E8E93",
  },
});
