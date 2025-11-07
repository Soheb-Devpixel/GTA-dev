import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import SearchGroupsBar from "./SearchGroupBar";
import GroupRecommendations from "./GroupRecommendations";
import SectionSeparator from "@/components/ui/SectionSeparator";
import AllGroups from "./AllGroups";
import Spinner from "@components/ui/spinner";
import { verticalScale } from "@/theme/Metrics";
import { fetchGroups, fetchNotJoinedGroups } from "@/services/groupServices";
import { useAuth } from "@/contexts/AuthContext";
import SearchBar from "@components/ui/SearchBar";

export default function ExploreGroupsSection() {
  const { user, loading: authLoading } = useAuth();
  const [loading, setLoading] = useState(false);
  const [recommendedGroups, setRecommendedGroups] = useState<any[]>([]);

  useEffect(() => {
    const loadGroups = async () => {
      setLoading(true);
      try {
        let res;
        if (user) {
          console.log("🔹 Fetching not-joined groups for user:", user.uid);
          res = await fetchNotJoinedGroups(user.uid);
          // console.log("not joined groups",res[0])

        } else {
          console.log("🌍 Fetching all public groups");
          res = await fetchGroups();
        }
        setRecommendedGroups(res);
      } catch (err) {
        console.error("❌ Error fetching groups:", err);
      } finally {
        setLoading(false);
      }
    };

    if (!authLoading) loadGroups();
  }, [user, authLoading]);

  // ✅ Show loading spinner
  if (loading) return <Spinner fullScreen />;

  return (
    <View style={styles.container}>
      {/* 🔍 Sticky Search Bar */}
      <View style={styles.stickyHeader}>
        <SearchBar value={""} onChangeText={function (text: string): void {
          throw new Error("Function not implemented.");
        } } />
      </View>

      {/* 🧭 Scrollable Group Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        <SectionSeparator />
        <GroupRecommendations groups={recommendedGroups} />
        <SectionSeparator />
        <AllGroups groups={recommendedGroups} />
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
    padding:16
  },
  scrollContainer: {
    paddingTop: verticalScale(80), // Leave space for sticky search bar
  },
});
