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


   const openFilters = () => {
    setModalKey((k) => k + 1);
    setShowFilter(true);
  };

  return (
    <View style={styles.container}>
      <Header/>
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
          <SearchBar />
        </View>
        <FilterButton onPress={openFilters} />
      </View>

       {/* filter modal (reusable) */}
      <FilterModal
        key={modalKey}
        visible={showFilter}
        onClose={() => setShowFilter(false)}
        onApply={(filters) => {
          console.log("applied filters:", filters);
          setShowFilter(false);
          // TODO: pass filters to list / backend
        }}
      />

      {/* ✅ Render content based on tab */}
      {selectedTab === 0 && <Explore />}
      {selectedTab === 1 && <MyImpact />}
      {selectedTab === 2 && <Saved />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  tabs: {
    paddingHorizontal: horizontalScale(16),
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-evenly",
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