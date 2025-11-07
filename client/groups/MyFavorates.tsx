import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import GroupListItem from "@/components/ui/GroupItem";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import { UserGroupItem } from "@/services/userGroups";
import { useRouter } from "expo-router";

interface MyFavoritesProps {
  groups: UserGroupItem[];
}

export default function MyFavorites({ groups }: MyFavoritesProps) {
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
        <Text style={styles.title}>My Favorites</Text>
        <Text style={styles.subtitle}>Based on your locations and interests</Text>
      </View>

      {/* Favorites list */}
      {groups && groups.length > 0 ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          {groups.map((group, index) => (
            <View key={group.groupId || index}>
              <GroupListItem
                id={group.groupId}
                name={group.groupName}
                // members={group.membersCount || 0}
                // events={group.eventsCount || 0}
                // notificationCount={group.notifications || 0}
                isFavorite={group.favorite || false}
                // imageUrl={group.groupImageUrl || ""}
                onPress={() => handlePress(group.groupId)} // 👈 handled here
              />
              {/* Divider */}
              {index !== groups.length - 1 && <View style={styles.divider} />}
            </View>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>You have no favorite groups yet.</Text>
        </View>
      )}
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
  emptyContainer: {
    paddingVertical: verticalScale(20),
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: moderateScale(14),
    color: "#8E8E93",
  },
});
