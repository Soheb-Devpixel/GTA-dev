import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import SearchGroupsBar from "./SearchGroupBar";
import MyFavorites from "./MyFavorates";
import SectionSeparator from "@/components/ui/SectionSeparator";
import UserAllGroups from "./UserAllGroups"; // ✅ renamed for clarity
import { verticalScale } from "@/theme/Metrics";
import { fetchUserGroupsById, UserGroupsResponse } from "@/services/userGroups";
import Spinner from "@components/ui/spinner";

export default function MyGroups() {
  const [data, setData] = useState<UserGroupsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        console.log("Fetching user groups...");
        const res = await fetchUserGroupsById("user1"); // dynamically replace later
        console.log("user groups",res)
        setData(res);
      } catch (err) {
        console.error("Error fetching user groups:", err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) return <Spinner fullScreen />;

  // ✅ Extract favorites and all groups safely
  const favoriteGroups = data?.joinedGroups?.filter(g => g.favorite) || [];
  const allJoinedGroups = data?.joinedGroups || [];
  const requestedGroups = data?.requestedGroups || [];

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
        {/* Favorites Section */}
        <MyFavorites groups={favoriteGroups} />

        {/* Separator Band */}
        <SectionSeparator />

        {/* All Groups Section */}
        <UserAllGroups joinedGroups={allJoinedGroups} />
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
    elevation: 4,
  },
  scrollContainer: {
    paddingTop: verticalScale(90), // leaves space for sticky search bar
    paddingBottom: verticalScale(100),
  },
});
