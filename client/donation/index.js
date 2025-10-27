// ...existing code...
import SearchBar from "@/components/ui/SearchBar";
import Tabs from "@/components/ui/Tabs";
import MyImpact from "@/donation/MyImpact";
import Saved from "@/donation/Saved";
import { useState } from "react";
import { StyleSheet, View } from "react-native";
import Explore from "./Explore"; // ✅ import your Explore component
import { horizontalScale, verticalScale } from "../theme/Metrics";
import FilterButton from "@/components/ui/FilterButton";
import FilterModal from "@/components/ui/FilterModal";
import Header from "@components/ui/Header";

// ...existing code...

export default function Index() {
  const [selectedTab, setSelectedTab] = useState(0);
  const [showFilter, setShowFilter] = useState(false);
  const [modalKey, setModalKey] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [appliedFilters, setAppliedFilters] = useState([]);

  const openFilters = () => {
    setModalKey((k) => k + 1);
    setShowFilter(true);
  };

  return (
    <View style={styles.container}>
      <Header />
      <View style={styles.tabs}>
        <Tabs
          tabs={[
            { label: "Explore" },
            { label: "My Impact", count: 12 },
            { label: "Saved", count: 12 },
          ]}
          defaultIndex={0}
          onTabChange={(index) => setSelectedTab(index)}
        />
      </View>

      {/* search + filter */}
      <View style={styles.searchRow}>
        <View style={styles.searchBar}>
          <SearchBar onChangeText={setSearchText} value={searchText} />
        </View>
        <FilterButton
          onPress={openFilters}
          filterCount={appliedFilters.length}
        />
      </View>

      {/* filter modal (reusable) */}
      <FilterModal
        key={modalKey}
        visible={showFilter}
        onClose={() => setShowFilter(false)}
        selectedFilters={{
          categories: appliedFilters,
          groupType: "All", // optional if you add later
          memberSize: null,
        }}
        onApply={(filters) => {
          console.log("applied filters:", filters);
          setAppliedFilters(filters.categories);
          setShowFilter(false);
        }}
      />

      {/* ✅ Render content based on tab */}
      {selectedTab === 0 && (
        <Explore
          searchText={searchText}
          selectedFilters={appliedFilters}
          setSelectedFilters={setAppliedFilters}
        />
      )}
      {selectedTab === 1 && (
        <MyImpact
          searchText={searchText}
          selectedFilters={{
            categories: appliedFilters,
            groupType: "All",
            memberSize: null,
          }}
          setSelectedFilters={(filters) =>
            setAppliedFilters(filters.categories || [])
          }
        />
      )}
      {selectedTab === 2 && (
        <Saved
          searchText={searchText}
          setSearchText={setSearchText}
          selectedFilters={{
            categories: appliedFilters,
            groupType: "All",
            memberSize: null,
          }}
          setSelectedFilters={(filters) =>
            setAppliedFilters(filters.categories || [])
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  tabs: {
    padding: verticalScale(4),
    paddingBottom: verticalScale(4),
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: horizontalScale(16),
    marginBottom: verticalScale(10),
  },
  searchBar: {
    flex: 1,
  },
  placeholder: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
