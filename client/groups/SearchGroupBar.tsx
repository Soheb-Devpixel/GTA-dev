import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import SearchBar from "@/components/ui/SearchBar";
import FilterButton from "@/components/ui/FilterButton";
import FilterModal from "@/components/ui/FilterModal"; // ✅ import modal
import { horizontalScale, verticalScale } from "@/theme/Metrics";

export default function SearchGroupsBar() {
  const [isFilterVisible, setFilterVisible] = useState(false);
  const [filters, setFilters] = useState({}); // optional for persistence

  const handleFilterPress = () => {
    setFilterVisible(true);
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.searchContainer}>
          <SearchBar placeholder="Search" />
        </View>
        <FilterButton onPress={handleFilterPress} />
      </View>

      {/* ✅ Filter Modal */}
      <FilterModal
        visible={isFilterVisible}
        onClose={() => setFilterVisible(false)}
        onApply={(selected) => {
          setFilters(selected);
          console.log("✅ Applied Filters:", selected);
        }}
        selectedFilters={filters}
      />
    </>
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
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3, // ✅ adds subtle shadow under bar
  },
  searchContainer: {
    flex: 1,
    marginRight: horizontalScale(8),
  },
});
