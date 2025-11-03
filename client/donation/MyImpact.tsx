import EventCampaignCard from "@/components/ui/EventCampaignCard";
import Headdings from "@/components/ui/headdings";
import TabsNew from "@/components/ui/TabsNew";
import React, { useState, useEffect, useMemo } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { fetchCharities } from "@/services/charityServices";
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
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const normalizedQuery = searchText.trim().toLowerCase();
  const userId = "1GMU34TOKfyLT7QlSVnT"; // ✅ your Firestore user id

  // ✅ Fetch campaigns user donated to
  useEffect(() => {
    const loadData = async () => {
      try {
        const allCharities = await fetchCharities();
        console.log("📦 All campaigns:", allCharities.length);

        // ✅ Filter campaigns where this user donated
        const myCampaigns = allCharities.filter((c: any) =>
          c.donors?.some?.((d: any) => d.userId === userId)
        );

        console.log("🎯 My donated campaigns:", myCampaigns);
        setCampaigns(myCampaigns);
      } catch (err: any) {
        console.error("❌ Error fetching campaigns:", err?.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // 🧮 Classify campaigns into All / In Progress / Finished
  const tabFilteredCampaigns = useMemo(() => {
    const now = new Date().getTime();

    const classify = (c: any) => {
      const endTime = c.endDate?._seconds
        ? c.endDate._seconds * 1000
        : new Date(c.endDate).getTime();
      return endTime < now ? "finished" : "inprogress";
    };

    const all = campaigns;
    const inProgress = campaigns.filter((c) => classify(c) === "inprogress");
    const finished = campaigns.filter((c) => classify(c) === "finished");

    if (selectedTab === 1) return inProgress;
    if (selectedTab === 2) return finished;
    return all;
  }, [campaigns, selectedTab]);

  // 🔍 Combine search + filters
  const filteredCampaigns = useMemo(() => {
    let result = tabFilteredCampaigns;

    // Search
    if (normalizedQuery) {
      result = result.filter((c) =>
        c.name?.toLowerCase().includes(normalizedQuery)
      );
    }

    // Category filters
    if (selectedFilters.categories.length > 0) {
      result = result.filter((c) =>
        selectedFilters.categories.some((cat) =>
          c.campaignType?.toLowerCase().includes(cat.toLowerCase())
        )
      );
    }

    return result;
  }, [tabFilteredCampaigns, normalizedQuery, selectedFilters]);

  // 🗑 Remove active filter
  const removeFilter = (filter: string) => {
    if (!setSelectedFilters) return;
    const updated = {
      ...selectedFilters,
      categories: selectedFilters.categories.filter((f) => f !== filter),
    };
    setSelectedFilters(updated);
  };

  // ✅ Navigate to details
  const navigateToDetail = (campaign: any) => {
    router.push({
      pathname: "/donation_stack/CampaignDetail",
      params: { id: campaign.id },
    });
  };

  // 🧮 Days left calculator
  const getDaysLeft = (endDate: any) => {
    try {
      const end = endDate?._seconds
        ? endDate._seconds * 1000
        : new Date(endDate).getTime();
      const diff = end - Date.now();
      return diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 0;
    } catch {
      return 0;
    }
  };

  // 🕒 Loading UI
  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#EA2934" />
        <Text style={styles.loaderText}>Loading your campaigns...</Text>
      </View>
    );
  }

  // ✅ Count tabs
  const now = Date.now();
  const inProgressCount = campaigns.filter((c) => {
    const end = c.endDate?._seconds
      ? c.endDate._seconds * 1000
      : new Date(c.endDate).getTime();
    return end > now;
  }).length;

  const finishedCount = campaigns.length - inProgressCount;

  return (
    <View style={styles.container}>
      {/* 🔹 Tabs */}
      <View style={styles.tabsWrapper}>
        <TabsNew
          tabs={[
            { label: `All (${campaigns.length})` },
            { label: `In Progress (${inProgressCount})` },
            { label: `Finished (${finishedCount})` },
          ]}
          defaultIndex={0}
          onTabChange={(index) => setSelectedTab(index)}
        />
      </View>

      {/* 🔍 Filter chips */}
      {selectedFilters.categories.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
        >
          {selectedFilters.categories.map((filter) => (
            <View key={filter} style={styles.filterChip}>
              <Text style={styles.filterText}>{filter}</Text>
              <TouchableOpacity onPress={() => removeFilter(filter)}>
                <MaterialIcons name="close" size={moderateScale(16)} color="#fff" />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}

      {/* 🏷️ Heading */}
      <Headdings
        title="Track Progress"
        subtitle="Monitor all campaigns you’ve supported."
      />

      {/* 📋 Campaign List */}
      <ScrollView contentContainerStyle={styles.listContainer}>
        {filteredCampaigns.length === 0 ? (
          <View style={{ paddingVertical: verticalScale(40) }}>
            <Text style={styles.noDataText}>No campaigns found</Text>
          </View>
        ) : (
          filteredCampaigns.map((item) => (
            <EventCampaignCard
              key={item.id}
              image={{ uri: item.coverImageUrl }}
              title={item.name}
              raisedFund={Number(item.raisedAmount || 0)}
              targetFund={Number(item.goalAmount || 1)}
              daysLeft={getDaysLeft(item.endDate)}
              isBookmarked={false}
              onPress={() => navigateToDetail(item)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

// 🎨 Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F8F8",
  },
  tabsWrapper: {
    flexDirection: "row",
    justifyContent: "center",
  },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loaderText: {
    marginTop: 10,
    color: "#555",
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
    paddingHorizontal: horizontalScale(12),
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
    marginTop: verticalScale(40),
  },
});
