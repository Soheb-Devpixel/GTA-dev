import React from "react";
import { View, StyleSheet } from "react-native";
import SearchBar from "@/components/ui/SearchBar";
import FilterButton from "@/components/ui/FilterButton";
import { horizontalScale, verticalScale } from "@/theme/Metrics";

export default function SearchGroupsBar() {
  const handleFilterPress = () => {
    console.log("Filter button clicked");
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <SearchBar placeholder="Search" />
      </View>
      <FilterButton onPress={handleFilterPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: verticalScale(20),
    paddingBottom: verticalScale(12),
    paddingHorizontal: horizontalScale(16),
    backgroundColor: "#FFFFFF",
  },
  searchContainer: {
    flex: 1,
    marginRight: horizontalScale(8),
  },
});
