import React, { useState, useEffect } from "react";
import { StyleSheet, View } from "react-native";
import SearchBar from "@/components/ui/SearchBar";
import Tabs from "@/components/ui/Tabs";
import MyImpact from "@/donation/MyImpact";
import Saved from "@/donation/Saved";
import Explore from "./Explore";
import { horizontalScale, verticalScale } from "../theme/Metrics";
import FilterButton from "@/components/ui/FilterButton";
import FilterModal from "@/components/ui/FilterModal";
import Header from "../components/ui/Header";
import { getSavedCampaigns } from "../services/savedServices";
import { fetchCharities } from "@/services/charityServices";

export default function Index() {
  const [selectedTab, setSelectedTab] = useState(0);
  const [showFilter, setShowFilter] = useState(false);
  const [modalKey, setModalKey] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [appliedFilters, setAppliedFilters] = useState([]);

  // ✅ new states for counts
  const [savedCount, setSavedCount] = useState(0);
  const [impactCount, setImpactCount] = useState(0);

  // ⚙️ use your logged-in userId here
  const userId = "1GMU34TOKfyLT7QlSVnT";

  const openFilters = () => {
    setModalKey((k) => k + 1);
    setShowFilter(true);
  };

  // ✅ Fetch Saved tab count
  const fetchSavedCount = async () => {
    try {
      const saved = await getSavedCampaigns(userId);
      setSavedCount(saved.length || 0);
    } catch (err) {
      console.log("❌ Error fetching saved count:", err.message);
    }
  };

  // ✅ Fetch My Impact tab count
  const fetchImpactCount = async () => {
    try {
      const data = await fetchCharities();
      const mine = data.filter(
        (c) => c?.donors?.some?.((d) => d.userId === userId)
      );
      setImpactCount(mine.length || 0);
    } catch (err) {
      console.log("❌ Error fetching impact count:", err.message);
    }
  };

  // ✅ load counts initially
  useEffect(() => {
    fetchSavedCount();
    fetchImpactCount();
  }, []);

  // ✅ refresh count when switching tabs
  useEffect(() => {
    if (selectedTab === 1) fetchImpactCount();
    if (selectedTab === 2) fetchSavedCount();
  }, [selectedTab]);

  return (
    <View style={styles.container}>
      <Header />

      {/* 🔖 Tabs with live count */}
      <View style={styles.tabs}>
        <Tabs
          tabs={[
            { label: "Explore" },
            { label: "My Impact", count: impactCount },
            { label: "Saved", count: savedCount },
          ]}
          defaultIndex={0}
          onTabChange={(index) => setSelectedTab(index)}
        />
      </View>

      {/* 🔍 Search + Filter */}
      <View style={styles.searchRow}>
        <View style={styles.searchBar}>
          <SearchBar onChangeText={setSearchText} value={searchText} />
        </View>
        <FilterButton
          onPress={openFilters}
          filterCount={appliedFilters.length}
        />
      </View>

      {/* 🎛 Filter Modal */}
      <FilterModal
        key={modalKey}
        visible={showFilter}
        onClose={() => setShowFilter(false)}
        selectedFilters={{
          categories: appliedFilters,
          groupType: "All",
          memberSize: null,
        }}
        onApply={(filters) => {
          console.log("applied filters:", filters);
          setAppliedFilters(filters.categories);
          setShowFilter(false);
        }}
      />

      {/* ✅ Render tab content */}
      {selectedTab === 0 && (
        <Explore
          searchText={searchText}
          selectedFilters={appliedFilters}
          setSelectedFilters={setAppliedFilters}
          onSavedChange={fetchSavedCount}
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
          onSavedChange={fetchSavedCount} // 🔥 notify parent when save/un-save happens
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
});
