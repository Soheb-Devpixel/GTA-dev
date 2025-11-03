import React, { useMemo, useEffect, useState } from "react";
import { router } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
  ToastAndroid,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import Headdings from "@/components/ui/headdings";
import EventCampaignCard from "@/components/ui/EventCampaignCard";
import { getSavedCampaigns, unsaveCampaign } from "../services/savedServices"; // ✅ include unsave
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
  onSavedChange?: () => void; // ✅ notify parent (Index)
};

export default function Saved({
  searchText = "",
  setSearchText,
  selectedFilters = { categories: [], groupType: "All", memberSize: null },
  setSelectedFilters,
  onSavedChange,
}: SavedProps) {
  const [savedCampaigns, setSavedCampaigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const userId = "1GMU34TOKfyLT7QlSVnT"; // 🔥 Replace later with logged-in user

  const normalizedQuery = searchText.trim().toLowerCase();

  // ✅ Load Saved Campaigns
  const loadSavedCampaigns = async () => {
    try {
      setLoading(true);
      const data = await getSavedCampaigns(userId);
      console.log("💾 Saved campaigns fetched:", data);
      setSavedCampaigns(data || []);
    } catch (err: any) {
      console.error("❌ Error fetching saved campaigns:", err?.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSavedCampaigns();
  }, []);

  // ✅ Handle Unsave (remove from bookmarks)
  const handleUnsave = async (campaignId: string) => {
    try {
      await unsaveCampaign(userId, campaignId);

      // remove from state immediately
      setSavedCampaigns((prev) => prev.filter((c) => c.id !== campaignId));

      // refresh parent count
      if (onSavedChange) onSavedChange();

      ToastAndroid.show("Removed from Saved", ToastAndroid.SHORT);
    } catch (err: any) {
      console.error("⚠️ Failed to un-save:", err?.message);
    }
  };

  // 🔍 Filter based on search + category filters
  const filteredSaved = useMemo(() => {
    let result = savedCampaigns;

    if (normalizedQuery) {
      result = result.filter((c) =>
        c.name?.toLowerCase().includes(normalizedQuery)
      );
    }

    if (selectedFilters.categories.length > 0) {
      result = result.filter((c) =>
        selectedFilters.categories.some((cat) =>
          c.campaignType?.toLowerCase().includes(cat.toLowerCase())
        )
      );
    }

    return result;
  }, [savedCampaigns, normalizedQuery, selectedFilters]);

  const removeFilter = (filter: string) => {
    if (!setSelectedFilters) return;
    const updated = {
      ...selectedFilters,
      categories: selectedFilters.categories.filter((f) => f !== filter),
    };
    setSelectedFilters(updated);
  };

  const navigateToDetail = (campaign: any) => {
    router.push({
      pathname: "/donation_stack/CampaignDetail",
      params: { id: campaign.id },
    });
  };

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

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#EA2934" />
        <Text style={styles.loaderText}>Loading your saved campaigns...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* ✅ Active Filters */}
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

      {/* 🏷️ Header */}
      <Headdings
        title={`Saved for Later (${savedCampaigns.length})`}
        subtitle="Your bookmarked campaigns, all in one place."
      />

      {/* 📋 Saved Campaigns List */}
      <ScrollView contentContainerStyle={styles.listContainer}>
        {filteredSaved.length === 0 ? (
          <Text style={styles.noDataText}>No saved campaigns found.</Text>
        ) : (
          filteredSaved.map((item) => (
            <EventCampaignCard
              key={item.id}
              image={{ uri: item.coverImageUrl }}
              title={item.name}
              raisedFund={Number(item.raisedAmount || 0)}
              targetFund={Number(item.goalAmount || 1)}
              daysLeft={getDaysLeft(item.endDate)}
              isBookmarked={true}
              onPress={() => navigateToDetail(item)}
              onBookmarkToggle={() => handleUnsave(item.id)} // ✅ allow unbookmark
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
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loaderText: {
    marginTop: 10,
    color: "#555",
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
    paddingBottom: verticalScale(200),
    paddingTop: verticalScale(8),
  },
  noDataText: {
    textAlign: "center",
    color: "#999",
    fontSize: moderateScale(14),
    marginTop: verticalScale(20),
  },
});
