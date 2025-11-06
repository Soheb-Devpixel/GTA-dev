import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import SearchGroupsBar from "./SearchGroupBar";
import MyFavorites from "./MyFavorates";
import SectionSeparator from "@/components/ui/SectionSeparator";
import UserAllGroups from "./UserAllGroups";
import { verticalScale } from "@/theme/Metrics";
import { fetchUserGroupsById, UserGroupsResponse } from "@/services/userGroups";
import Spinner from "@components/ui/spinner";
import { useAuth } from "@/contexts/AuthContext";
import EmptyState from "@/components/ui/EmtyState";
import emptyBox from "@/assets/images/empty-box.png"; // ✅ image import
import { useRouter } from "expo-router";

export default function MyGroups() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [data, setData] = useState<UserGroupsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        console.log("Fetching user groups for:", user.uid);
        const res = await fetchUserGroupsById(user.uid);
        setData(res);
      } catch (err) {
        console.error("Error fetching user groups:", err);
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading) load();
  }, [user, authLoading]);

  // ✅ Show loading spinner
  if (loading) return <Spinner fullScreen />;

  // ✅ If not authenticated → show empty state
  if (!user) {
    return (
      <EmptyState
        title="You're not logged in"
        subtitle="Please login to view your joined and favorite groups."
        highlightText="Login"
        onHighlightPress={() => console.log("")}
        image={emptyBox}
        gap={50}
      />
    );
  }

  // ✅ Extract favorites and groups
  const favoriteGroups = data?.joinedGroups?.filter((g) => g.favorite) || [];
  const allJoinedGroups = data?.joinedGroups || [];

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
    paddingTop: verticalScale(90),
    paddingBottom: verticalScale(100),
  },
});
