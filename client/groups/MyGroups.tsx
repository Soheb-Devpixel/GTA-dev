import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import SearchGroupsBar from "./SearchGroupBar";
import MyFavorites from "./MyFavorates";
import SectionSeparator from "@/components/ui/SectionSeparator";
import AllGroups from "./AllGroups";
import { verticalScale } from "@/theme/Metrics";

export default function MyGroups() {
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
        <MyFavorites />

        {/* Separator Band */}
        <SectionSeparator />

        {/* All Groups Section */}
        <AllGroups />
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
