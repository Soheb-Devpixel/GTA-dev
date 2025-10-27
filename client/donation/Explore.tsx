import React, { useState, useMemo } from "react";
import {
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
} from "react-native";
import { router } from "expo-router";
import { MaterialCommunityIcons, MaterialIcons } from "@expo/vector-icons";
import DonationEventsCard from "@/components/ui/DonationEventsCard";
import EventCampaignCard from "@/components/ui/EventCampaignCard";
import ScrollDots from "../components/ui/ScrollDots";

import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../theme/Metrics";

const { width } = Dimensions.get("window");

type ExploreProps = {
  searchText?: string;
  selectedFilters?: string[];
  setSelectedFilters?: (filters: string[]) => void;
};

export default function Explore({
  searchText = "",
  selectedFilters = [],
  setSelectedFilters,
}: ExploreProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [showFeatured, setShowFeatured] = useState(true);

  const normalizedQuery = searchText.trim().toLowerCase();

  // ✅ Sample Campaign Data
  const allEvents = [
    {
      id: 4,
      title: "Building Old Age Home",
      category: "Community",
      image: require("@/assets/images/gta1.jpg"),
      raisedFund: 250000,
      targetFund: 500000,
      daysLeft: 12,
      isBookmarked: true,
    },
    {
      id: 5,
      title: "Tree Plantation Drive",
      category: "Environment",
      image: require("@/assets/images/gta2.jpeg"),
      raisedFund: 120000,
      targetFund: 200000,
      daysLeft: 8,
      isBookmarked: false,
    },
    {
      id: 6,
      title: "Scholarships for Students",
      category: "Education",
      image: require("@/assets/images/gta3.jpg"),
      raisedFund: 300000,
      targetFund: 600000,
      daysLeft: 15,
      isBookmarked: true,
    },
    {
      id: 7,
      title: "Free Health Checkups",
      category: "Medical",
      image: require("@/assets/images/gta4.jpg"),
      raisedFund: 100000,
      targetFund: 400000,
      daysLeft: 10,
      isBookmarked: true,
    },
  ];

  // ✅ Combine Search + Filter logic
  const filteredEvents = useMemo(() => {
    let events = allEvents;

    // Apply search
    if (normalizedQuery) {
      events = events.filter((e) =>
        e.title.toLowerCase().includes(normalizedQuery)
      );
    }

    // Apply selected filters
    if (selectedFilters.length > 0) {
      events = events.filter((e) =>
        selectedFilters.some((f) =>
          e.category.toLowerCase().includes(f.toLowerCase())
        )
      );
    }

    return events;
  }, [normalizedQuery, selectedFilters]);

  // ✅ Remove a filter chip
  const removeFilter = (filter: string) => {
    if (!setSelectedFilters) return; // safety check
    const updated = selectedFilters.filter((f) => f !== filter);
    setSelectedFilters(updated); // ✅ updates parent state
  };

  // ✅ Navigation
  const navigateToDetail = (event: any) => {
    const payload = {
      name: event.title,
      type: event.category,
      image: event.image,
      raisedFund: event.raisedFund,
      targetFund: event.targetFund,
      daysLeft: event.daysLeft,
      targetReachedPercent: Math.round(
        (event.raisedFund / event.targetFund) * 100
      ),
      description: event.description ?? "",
    };

    router.push({
      pathname: "/donation_stack/CampaignDetail",
      params: { event: JSON.stringify(payload) },
    });
  };

  const handleScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const pageIndex = Math.round(offsetX / width);
    setCurrentPage(pageIndex);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* ✅ Show selected filters */}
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

      {/* ✅ Show search result count */}
      {!normalizedQuery && selectedFilters.length === 0 && (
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
                {allEvents.map((event) => (
                  <View key={event.id} style={styles.cardWrapper}>
                    <DonationEventsCard
                      key={event.id}
                      type={event.category}
                      name={event.title}
                      raisedFund={event.raisedFund}
                      targetFund={event.targetFund}
                      daysLeft={event.daysLeft}
                      targetReachedPercent={Math.round(
                        (event.raisedFund / event.targetFund) * 100
                      )}
                      isBookmarked={event.isBookmarked}
                      image={event.image}
                      onPress={() => navigateToDetail(event)}
                    />
                  </View>
                ))}
              </ScrollView>

              <View style={styles.dotsContainer}>
                <ScrollDots
                  currentDot={currentPage + 1}
                  totalDots={allEvents.length}
                />
              </View>
            </View>
          )}
        </>
      )}

      {/* ✅ List of filtered campaigns */}
      <View style={styles.listSection}>
        {filteredEvents.length > 0 ? (
          filteredEvents.map((event) => (
            <EventCampaignCard
              key={event.id}
              {...event}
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
  featureHeadingRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: verticalScale(4),
    paddingHorizontal: horizontalScale(18),
  },
  carouselContainer: {
    height: verticalScale(350),
    position: "relative",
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
  eyeButton: {
    flexDirection: "row",
    alignItems: "center",
  },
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
  filterChipsContainer: {
    paddingHorizontal: horizontalScale(10),
    paddingTop: verticalScale(8),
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
  searchResultText: {
    marginLeft: horizontalScale(14),
    marginVertical: verticalScale(6),
    color: "#555",
    fontWeight: "600",
  },
});
