import React, { useCallback, useState, useMemo } from "react";
import { View, StyleSheet, ScrollView, Text } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import SearchBar from "@components/ui/SearchBar";
import GroupRecommendations from "./GroupRecommendations";
import SectionSeparator from "@/components/ui/SectionSeparator";
import AllGroups from "./AllGroups";
import Spinner from "@components/ui/spinner";
import { verticalScale } from "@/theme/Metrics";
import { fetchGroups, fetchNotJoinedGroups } from "@/services/groupServices";
import { useAuth } from "@/contexts/AuthContext";

export default function ExploreGroupsSection() {
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [recommendedGroups, setRecommendedGroups] = useState<any[]>([]);
  const [searchText, setSearchText] = useState("");

  // ✅ Always declare hooks first — no conditional return above
  const loadGroups = useCallback(async () => {
    setLoading(true);
    try {
      let res;
      if (user) {
        console.log("🔹 Fetching not-joined groups for user:", user.uid);
        res = await fetchNotJoinedGroups(user.uid);
      } else {
        console.log("🌍 Fetching all public groups");
        res = await fetchGroups();
      }
      setRecommendedGroups(res || []);
    } catch (err) {
      console.error("❌ Error fetching groups:", err);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useFocusEffect(
    useCallback(() => {
      if (!authLoading) loadGroups();
    }, [authLoading, loadGroups])
  );

  // ✅ Derived values outside of conditionals
  const filteredGroups = useMemo(() => {
    if (!searchText.trim()) return recommendedGroups;
    const lower = searchText.toLowerCase();
    return recommendedGroups.filter(
      (g) =>
        g.groupName?.toLowerCase().includes(lower) ||
        g.groupVisibility?.toLowerCase().includes(lower)
    );
  }, [searchText, recommendedGroups]);

  const isSearching = searchText.trim().length > 0;
  const hasResults = filteredGroups.length > 0;

  // ✅ Now safe to conditionally return JSX (hooks already declared)
  if (loading) return <Spinner fullScreen />;

  return (
    <View style={styles.container}>
      {/* 🔍 Sticky Search Bar */}
      <View style={styles.stickyHeader}>
        <SearchBar
          placeholder="Search groups"
          value={searchText}
          onChangeText={setSearchText}
          onClear={() => setSearchText("")}
        />
      </View>

      {/* 🧭 Scrollable Group Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {isSearching ? (
          hasResults ? (
            <>
              <SectionSeparator />
              <AllGroups groups={filteredGroups} />
            </>
          ) : (
            <View style={styles.noResultsContainer}>
              <Text style={styles.noResultsText}>No groups found</Text>
            </View>
          )
        ) : (
          <>
            <SectionSeparator />
            <GroupRecommendations groups={recommendedGroups} />
            <SectionSeparator />
            <AllGroups groups={recommendedGroups} />
          </>
        )}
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
    padding: 16,
  },
  scrollContainer: {
    paddingTop: verticalScale(80),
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
