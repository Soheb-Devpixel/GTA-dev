import EventCampaignCard from "@/components/ui/EventCampaignCard";
import Headdings from "@/components/ui/headdings";
import React, { useMemo } from "react";
import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../theme/Metrics";

type FilterState = {
  categories: string[];
  groupType: string;
  memberSize: string | null;
};

type SavedProps = {
  searchText?: string;
  setSearchText?: (text: string) => void;
  selectedFilters?: FilterState;
  setSelectedFilters?: (filters: FilterState) => void;
};

export default function Saved({
  searchText = "",
  setSearchText,
  selectedFilters = { categories: [], groupType: "All", memberSize: null },
  setSelectedFilters,
}: SavedProps) {
  // 🧩 Sample saved campaigns
  const savedCampaigns = [
    {
      id: 1,
      title: "Building Old Age Home",
      category: "Community",
      raisedFund: 250000,
      targetFund: 500000,
      daysLeft: 12,
      image: require("@/assets/images/gta1.jpg"),
      isBookmarked: true,
      description: "Helping elderly individuals with new housing and support.",
    },
    {
      id: 2,
      title: "Scholarships for Students",
      category: "Education",
      raisedFund: 300000,
      targetFund: 600000,
      daysLeft: 20,
      image: require("@/assets/images/gta2.jpeg"),
      isBookmarked: true,
      description: "Funding education for students in need.",
    },
    {
      id: 3,
      title: "Tree Plantation Drive",
      category: "Environment",
      raisedFund: 450000,
      targetFund: 500000,
      daysLeft: 5,
      image: require("@/assets/images/gta3.jpg"),
      isBookmarked: true,
      description: "Promoting greenery through tree plantations.",
    },
  ];

  // 🔍 Normalize query
  const normalizedQuery = searchText.trim().toLowerCase();

  // 🔍 Apply search + filter logic (consistent with Explore/MyImpact)
  const filteredSaved = useMemo(() => {
    let result = savedCampaigns;

    // ✅ Search filter
    if (normalizedQuery) {
      result = result.filter((c) =>
        c.title.toLowerCase().includes(normalizedQuery)
      );
    }

    // ✅ Category filter
    if (selectedFilters.categories.length > 0) {
      result = result.filter((c) =>
        selectedFilters.categories.some(
          (cat) => c.category.toLowerCase() === cat.toLowerCase()
        )
      );
    }

    // ✅ Group type (placeholder logic)
    if (selectedFilters.groupType && selectedFilters.groupType !== "All") {
      result = result.filter(() =>
        selectedFilters.groupType === "Public" ? true : false
      );
    }

    return result;
  }, [normalizedQuery, selectedFilters]);

  // 🗑 Remove filter chip
  const removeFilter = (filter: string) => {
    if (!setSelectedFilters) return;
    const updated = {
      ...selectedFilters,
      categories: selectedFilters.categories.filter((f) => f !== filter),
    };
    setSelectedFilters(updated);
  };

  // 🚀 Navigate to details
  const navigateToDetail = (campaign: any) => {
    const payload = {
      name: campaign.title,
      type: campaign.category,
      image: campaign.image,
      raisedFund: campaign.raisedFund,
      targetFund: campaign.targetFund,
      daysLeft: campaign.daysLeft,
      targetReachedPercent: Math.round(
        (campaign.raisedFund / campaign.targetFund) * 100
      ),
      description: campaign.description,
    };

    router.push({
      pathname: "/donation_stack/CampaignDetail",
      params: { event: JSON.stringify(payload) },
    });
  };

  return (
    <View style={styles.container}>
      {/* 🔍 Search term + Filters row — appears under search input */}
      {selectedFilters.categories.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {/* Search chip */}
          {searchText.length > 0 && (
            <View style={styles.filterChip}>
              <Text style={styles.filterText}>{searchText}</Text>
              <TouchableOpacity onPress={() => setSearchText?.("")}>
                <MaterialIcons
                  name="close"
                  size={moderateScale(16)}
                  color="#fff"
                />
              </TouchableOpacity>
            </View>
          )}

          {/* Filter chips */}
          {selectedFilters.categories.map((filter) => (
            <View key={filter} style={styles.filterChip}>
              <Text style={styles.filterText}>{filter}</Text>
              <TouchableOpacity onPress={() => removeFilter(filter)}>
                <MaterialIcons
                  name="close"
                  size={moderateScale(16)}
                  color="#fff"
                />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}

      {/* 🏷️ Heading */}
      <Headdings
        title="Saved for Later"
        subtitle="Your bookmarked campaigns, all in one place."
      />

      {/* 📋 Saved Campaign List */}
      <ScrollView contentContainerStyle={styles.listContainer}>
        {filteredSaved.length === 0 ? (
          <Text style={styles.noDataText}>No saved campaigns found.</Text>
        ) : (
          filteredSaved.map((item) => (
            <EventCampaignCard
              key={item.id}
              image={item.image}
              title={item.title}
              raisedFund={item.raisedFund}
              targetFund={item.targetFund}
              daysLeft={item.daysLeft}
              isBookmarked={item.isBookmarked}
              onPress={() => navigateToDetail(item)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

// 🧾 Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },
  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(8),
    paddingHorizontal: horizontalScale(12),
    marginTop: verticalScale(6),
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EA2934",
    paddingHorizontal: horizontalScale(12),
    paddingVertical: verticalScale(6),
    borderRadius: 20,
  },
  filterText: {
    color: "#fff",
    fontWeight: "600",
    marginRight: 6,
  },
  listContainer: {
    paddingHorizontal: horizontalScale(10),
    paddingBottom: verticalScale(100),
    paddingTop: verticalScale(10),
  },
  noDataText: {
    textAlign: "center",
    color: "#999",
    fontSize: moderateScale(14),
    marginTop: verticalScale(20),
  },
});
