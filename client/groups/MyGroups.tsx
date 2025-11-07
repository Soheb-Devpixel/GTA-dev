import React, { useCallback, useState, useMemo } from "react";
import { View, StyleSheet, ScrollView, Text } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import SearchBar from "@components/ui/SearchBar";
import MyFavorites from "./MyFavorates";
import SectionSeparator from "@/components/ui/SectionSeparator";
import UserAllGroups from "./UserAllGroups";
import Spinner from "@components/ui/spinner";
import EmptyState from "@/components/ui/EmtyState";
import emptyBox from "@/assets/images/empty-box.png";
import { verticalScale } from "@/theme/Metrics";
import { fetchUserGroupsById } from "@/services/userGroups";
import { useAuth } from "@/contexts/AuthContext";

export default function MyGroups() {
  const { user, loading: authLoading } = useAuth();
  const [joinedGroups, setJoinedGroups] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");

  // Always declare hooks first, no conditions above
  const loadUserGroups = useCallback(async () => {
    if (!user) {
      setJoinedGroups([]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      console.log("📡 Fetching joined groups for:", user.uid);
      const groups = await fetchUserGroupsById(user.uid);
      setJoinedGroups(groups || []);
    } catch (err) {
      console.error("❌ Error fetching user groups:", err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      if (!authLoading) loadUserGroups();
    }, [authLoading, loadUserGroups])
  );

  // Always define computed values outside conditional returns
  const favoriteGroups = useMemo(
    () => joinedGroups.filter((g) => g.favorite),
    [joinedGroups]
  );

  const filteredGroups = useMemo(() => {
    if (!searchText.trim()) return joinedGroups;
    const lower = searchText.toLowerCase();
    return joinedGroups.filter(
      (g) =>
        g.groupName.toLowerCase().includes(lower) ||
        g.groupVisibility?.toLowerCase().includes(lower)
    );
  }, [searchText, joinedGroups]);

  const isSearching = searchText.trim().length > 0;
  const hasResults = filteredGroups.length > 0;

  // ✅ Now safe to conditionally return
  if (loading) return <Spinner fullScreen />;

  if (!user) {
    return (
      <EmptyState
        title="You're not logged in"
        subtitle="Please login to view your joined and favorite groups."
        highlightText="Login"
        onHighlightPress={() => console.log("Navigate to login")}
        image={emptyBox}
        gap={50}
      />
    );
  }

  // ✅ Render normally
  return (
    <View style={styles.container}>
      <View style={styles.stickyHeader}>
        <SearchBar
          placeholder="Search your groups"
          value={searchText}
          onChangeText={setSearchText}
          onClear={() => setSearchText("")}
        />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {!isSearching && favoriteGroups.length > 0 && (
          <>
            <MyFavorites groups={favoriteGroups} />
            <SectionSeparator />
          </>
        )}

        {hasResults ? (
          <UserAllGroups joinedGroups={filteredGroups} />
        ) : (
          <View style={styles.noResultsContainer}>
            <Text style={styles.noResultsText}>No groups found</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  stickyHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    backgroundColor: "#FFFFFF",
    elevation: 4,
    padding: 16,
  },
  scrollContainer: {
    paddingTop: verticalScale(90),
    paddingBottom: verticalScale(100),
  },
  noResultsContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(60),
  },
  noResultsText: {
    fontSize: 15,
    color: "#8E8E93",
  },
});
