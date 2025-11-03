import React, { useState, useEffect, useMemo } from "react";
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import DonationEventsCard from "@/components/ui/DonationEventsCard";
import EventCampaignCard from "@/components/ui/EventCampaignCard";
import ScrollDots from "@/components/ui/ScrollDots";
import { fetchCharities } from "@/services/charityServices";
import {
  saveCampaign,
  unsaveCampaign,
  getSavedCampaigns,
} from "../services/savedServices"; // ✅ bookmark APIs
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "@/theme/Metrics";

const { width } = Dimensions.get("window");

type ExploreProps = {
  searchText?: string;
  selectedFilters?: string[];
  setSelectedFilters?: (filters: string[]) => void;
  onSavedChange?: () => void;
};

export default function Explore({
  searchText = "",
  selectedFilters = [],
  setSelectedFilters,
  onSavedChange
}: ExploreProps) {
  const [charities, setCharities] = useState<any[]>([]);
  const [featured, setFeatured] = useState<any[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(0);
  const [showFeatured, setShowFeatured] = useState(true);

  const userId = "1GMU34TOKfyLT7QlSVnT"; // 🔥 Example user (replace later with logged-in user)

  const normalizedQuery = searchText.trim().toLowerCase();

  // ✅ Calculate days left
  const getDaysLeft = (endDate: any) => {
    try {
      if (!endDate) return 0;
      const end = endDate?._seconds
        ? endDate._seconds * 1000
        : new Date(endDate).getTime();
      const diff = end - Date.now();
      return diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 0;
    } catch {
      return 0;
    }
  };

  // ✅ Load campaigns + saved list
  useEffect(() => {
    const loadCharities = async () => {
      try {
        const [allCharities, saved] = await Promise.all([
          fetchCharities(),
          getSavedCampaigns(userId),
        ]);

        console.log("🔥 All campaigns:", allCharities.length);

        const featuredList = allCharities.filter((c: any) => c.isFeatured === true);
        const ongoingList = allCharities.filter((c: any) => !c.isFeatured);

        setFeatured(featuredList);
        setCharities(ongoingList);
        setSavedIds(saved.map((c: any) => c.id));
      } catch (err: any) {
        console.error("❌ Error fetching data:", err.message);
      } finally {
        setLoading(false);
      }
    };
    loadCharities();
  }, []);

  // ✅ Toggle Bookmark
const toggleBookmark = async (charityId: string) => {
  try {
    const isSaved = savedIds.includes(charityId);

    if (isSaved) {
      await unsaveCampaign(userId, charityId);
      setSavedIds((prev) => prev.filter((id) => id !== charityId));
    } else {
      await saveCampaign(userId, charityId);
      setSavedIds((prev) => [...prev, charityId]);
    }

    // ✅ update count on parent (Index.tsx)
    if (onSavedChange) onSavedChange();
  } catch (err: any) {
    console.error("⚠️ Bookmark toggle failed:", err.message);
  }
};


  // ✅ Filter logic for search & filters
  const filteredCharities = useMemo(() => {
    let events = charities;

    if (normalizedQuery) {
      events = events.filter((e) =>
        e.name?.toLowerCase().includes(normalizedQuery)
      );
    }

    if (selectedFilters.length > 0) {
      events = events.filter((e) =>
        selectedFilters.some((f) =>
          e.campaignType?.toLowerCase().includes(f.toLowerCase())
        )
      );
    }

    return events;
  }, [normalizedQuery, selectedFilters, charities]);

  // ✅ Remove Filter Chip
  const removeFilter = (filter: string) => {
    if (!setSelectedFilters) return;
    const updated = selectedFilters.filter((f) => f !== filter);
    setSelectedFilters(updated);
  };

  // ✅ Navigate to Campaign Detail
  const navigateToDetail = (event: any) => {
    router.push({
      pathname: "/donation_stack/CampaignDetail",
      params: { id: event.id },
    });
  };

  const handleScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const pageIndex = Math.round(offsetX / width);
    setCurrentPage(pageIndex);
  };

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#EA2934" />
        <Text style={styles.loaderText}>Loading campaigns...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* ✅ Selected Filters */}
      {selectedFilters.length > 0 && (
        <View style={styles.filterChipsWrapper}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filterRow}
          >
            {selectedFilters.map((filter) => (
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
        </View>
      )}

      {/* ✅ Featured Campaigns */}
      {featured.length > 0 && !normalizedQuery && selectedFilters.length === 0 && (
        <>
          <View style={styles.featureHeadingRow}>
            <Text style={styles.featureHeading}>Featured Campaigns</Text>
            <TouchableOpacity
              onPress={() => setShowFeatured((v) => !v)}
              style={styles.eyeButton}
            >
              <Text style={styles.eyeLabel}>
                {showFeatured ? "Hide" : "Show"}
              </Text>
              <MaterialCommunityIcons
                name={showFeatured ? "eye-off" : "eye"}
                size={moderateScale(20)}
                color="#434343"
              />
            </TouchableOpacity>
          </View>

          {showFeatured && (
            <View style={styles.carouselContainer}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                pagingEnabled
                onMomentumScrollEnd={handleScrollEnd}
                contentContainerStyle={styles.cardsRow}
              >
                {featured.map((event) => (
                  <View key={event.id} style={styles.cardWrapper}>
                    <DonationEventsCard
                      key={event.id}
                      type={event.campaignType}
                      name={event.name}
                      raisedFund={Number(event.raisedAmount || 0)}
                      targetFund={Number(event.goalAmount || 1)}
                      daysLeft={getDaysLeft(event.endDate)}
                      targetReachedPercent={Math.round(
                        (Number(event.raisedAmount || 0) /
                          Number(event.goalAmount || 1)) *
                          100
                      )}
                      isBookmarked={savedIds.includes(event.id)} // ✅ sync state
                      image={{ uri: event.coverImageUrl }}
                      onBookmarkToggle={() => toggleBookmark(event.id)} // ✅ toggle action
                      onPress={() => navigateToDetail(event)}
                    />
                  </View>
                ))}
              </ScrollView>

              <View style={styles.dotsContainer}>
                <ScrollDots
                  currentDot={currentPage + 1}
                  totalDots={featured.length}
                />
              </View>
            </View>
          )}
        </>
      )}

      {/* ✅ Ongoing Campaigns */}
      <View style={styles.listSection}>
        <Text style={styles.sectionTitle}>On Going Initiatives</Text>
        <Text style={styles.sectionDescription}>
          List of all the live campaigns under GTA
        </Text>
        {filteredCharities.length > 0 ? (
          filteredCharities.map((event) => (
            <EventCampaignCard
              key={event.id}
              title={event.name}
              image={{ uri: event.coverImageUrl }}
              raisedFund={Number(event.raisedAmount || 0)}
              targetFund={Number(event.goalAmount || 1)}
              daysLeft={getDaysLeft(event.endDate)}
              isBookmarked={savedIds.includes(event.id)} // ✅ sync visual state
              onBookmarkToggle={() => toggleBookmark(event.id)} 
              onPress={() => navigateToDetail(event)}
            />
          ))
        ) : (
          <Text style={styles.noDataText}>No campaigns found.</Text>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingBottom: verticalScale(20),
    backgroundColor: "#f8f8f8",
    paddingTop: verticalScale(5),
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
  featureHeadingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: verticalScale(4),
    paddingHorizontal: horizontalScale(18),
  },
  carouselContainer: {
    height: verticalScale(350),
    marginTop: verticalScale(4),
    paddingVertical: verticalScale(6),
  },
  dotsContainer: { alignItems: "center" },
  cardsRow: { flexDirection: "row" },
  cardWrapper: { width: width, paddingHorizontal: horizontalScale(10) },
  featureHeading: {
    fontSize: moderateScale(16),
    fontWeight: "800",
    color: "#434343",
  },
  eyeButton: { flexDirection: "row", alignItems: "center" },
  eyeLabel: {
    fontSize: moderateScale(14),
    color: "#434343",
    marginRight: 4,
  },
  listSection: {
    paddingHorizontal: horizontalScale(12),
    paddingTop: verticalScale(10),
    paddingBottom: verticalScale(100),
    backgroundColor: "#fff",
  },
  noDataText: {
    textAlign: "center",
    color: "gray",
    marginTop: verticalScale(20),
    fontSize: moderateScale(14),
  },
  filterChipsWrapper: {
    paddingVertical: verticalScale(6),
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  filterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(8),
    paddingHorizontal: horizontalScale(12),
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
    fontSize: moderateScale(13),
  },
  sectionTitle: {
    fontSize: moderateScale(16),
    fontWeight: "800",
    marginBottom: verticalScale(8),
    color: "#434343",
    marginLeft: horizontalScale(8),
  },
  sectionDescription: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    marginBottom: verticalScale(8),
    marginLeft: horizontalScale(8),
    color: "gray",
  },
});
