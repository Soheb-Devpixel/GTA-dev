import EventCampaignCard from "@/components/ui/EventCampaignCard";
import Headdings from "@/components/ui/headdings";
import TabsNew from "@/components/ui/TabsNew";
import React, { useState, useMemo } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";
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

type MyImpactProps = {
  searchText?: string;
  setSearchText?: (text: string) => void;
  selectedFilters?: FilterState;
  setSelectedFilters?: (filters: FilterState) => void;
};

export default function MyImpact({
  searchText = "",
  setSearchText,
  selectedFilters = { categories: [], groupType: "All", memberSize: null },
  setSelectedFilters,
}: MyImpactProps) {
  const [selectedTab, setSelectedTab] = useState(0);

  // 🧩 Sample campaign data
  const campaigns = [
    {
      id: 1,
      title: "Building Old Age Home",
      category: "Community",
      raisedFund: 250000,
      targetFund: 500000,
      daysLeft: 12,
      image: require("@/assets/images/gta1.jpg"),
      isBookmarked: false,
      status: "inProgress",
      description: "Helping the elderly by building safe housing facilities.",
    },
    {
      id: 2,
      title: "Scholarships for Students",
      category: "Education",
      raisedFund: 250000,
      targetFund: 500000,
      daysLeft: 10,
      image: require("@/assets/images/gta2.jpeg"),
      isBookmarked: true,
      status: "inProgress",
      description: "Providing scholarships for underprivileged students.",
    },
    {
      id: 3,
      title: "Flood Relief Support",
      category: "Social Causes",
      raisedFund: 500000,
      targetFund: 500000,
      daysLeft: 0,
      image: require("@/assets/images/gta3.jpg"),
      isBookmarked: true,
      status: "finished",
      description: "Supporting flood-affected families with relief material.",
    },
    {
      id: 4,
      title: "Tree Plantation Drive",
      category: "Environment",
      raisedFund: 500000,
      targetFund: 500000,
      daysLeft: 0,
      image: require("@/assets/images/gta1.jpg"),
      isBookmarked: false,
      status: "finished",
      description:
        "Promoting green spaces through a large-scale plantation drive.",
    },
  ];

  // 🔍 Normalize and memoize search query
  const normalizedQuery = searchText.trim().toLowerCase();

  // 🧮 Filter by tab (All / In Progress / Finished)
  const tabFilteredCampaigns =
    selectedTab === 0
      ? campaigns
      : selectedTab === 1
      ? campaigns.filter((c) => c.status === "inProgress")
      : campaigns.filter((c) => c.status === "finished");

  // 🔍 Combine search + filters
  const filteredCampaigns = useMemo(() => {
    let result = tabFilteredCampaigns;

    // ✅ Search filter
    if (normalizedQuery) {
      result = result.filter((c) =>
        c.title.toLowerCase().includes(normalizedQuery)
      );
    }

    // ✅ Category filter
    if (selectedFilters.categories.length > 0) {
      result = result.filter((c) =>
        selectedFilters.categories.some((cat) =>
          c.category.toLowerCase().includes(cat.toLowerCase())
        )
      );
    }

    // ✅ GroupType (placeholder logic)
    if (selectedFilters.groupType && selectedFilters.groupType !== "All") {
      result = result.filter(() =>
        selectedFilters.groupType === "Public" ? true : false
      );
    }

    return result;
  }, [normalizedQuery, selectedTab, selectedFilters]);

  // 🗑 Remove filter chip
  const removeFilter = (filter: string) => {
    if (!setSelectedFilters) return;
    const updated = {
      ...selectedFilters,
      categories: selectedFilters.categories.filter((f) => f !== filter),
    };
    setSelectedFilters(updated);
  };

  // 🚀 Navigate to CampaignDetail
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
      {/* 🔹 Tabs */}
      <View style={styles.tabsWrapper}>
        <TabsNew
          tabs={[
            { label: "All" },
            { label: "In Progress" },
            { label: "Finished" },
          ]}
          defaultIndex={0}
          onTabChange={(index) => setSelectedTab(index)}
        />
      </View>

      {/* 🔍 Search term + Filters row — moved ABOVE heading */}
      {(searchText.length > 0 || selectedFilters.categories.length > 0) && (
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
        title="Track Progress"
        subtitle="Updates and reports from the campaigns you support."
      />

      {/* 📋 Campaign List */}
      <ScrollView contentContainerStyle={styles.listContainer}>
        {filteredCampaigns.length === 0 ? (
          <Text style={styles.noDataText}>No campaigns found</Text>
        ) : (
          filteredCampaigns.map((item) => (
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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },
  tabsWrapper: {
    flexDirection: "row",
    justifyContent: "center",
  },
  listContainer: {
    paddingHorizontal: horizontalScale(10),
    paddingBottom: verticalScale(100),
    paddingTop: verticalScale(10),
  },
  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(8),
    paddingHorizontal: horizontalScale(8),
    marginTop: verticalScale(2),
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EA2934",
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(6),
    borderRadius: 20,
  },
  filterText: {
    color: "#fff",
    fontWeight: "600",
    marginRight: 6,
  },
  noDataText: {
    textAlign: "center",
    color: "#999",
    fontSize: moderateScale(14),
    marginTop: verticalScale(20),
  },
});
