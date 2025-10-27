import React, { useState, useRef } from "react";
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Animated,
} from "react-native";

import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../theme/Metrics";
import SearchBar from "@/components/ui/SearchBar";
import Explore from "@/events/Explore";
import MyEvents from "@/events/MyEvents";
import SavedEvents from "@/events/SavedEvents";
import Header from "@components/ui/Header";
import SectionSeparator from "../components/ui/SectionSeparator";
import FilterButton from "@components/ui/FilterBtn";
import FilterModal from "@/components/ui/FilterModal";

export default function Events() {
  const [selectedTab, setSelectedTab] = useState(0);
  const underlineAnim = useRef(new Animated.Value(0)).current;
  const [showFilter, setShowFilter] = useState(false);
  const [modalKey, setModalKey] = useState(0);

  const openFilters = () => {
    setModalKey((k) => k + 1);
    setShowFilter(true);
  };

  const tabs = [
    { label: "Explore" },
    { label: "My Events", count: 12 },
    { label: "Saved Events", count: 4 },
  ];

  const tabWidthPercent = 100 / tabs.length;

  const handleTabPress = (index) => {
    setSelectedTab(index);
    Animated.timing(underlineAnim, {
      toValue: index,
      duration: 250,
      useNativeDriver: false,
    }).start();
  };

  const renderContent = () => {
    switch (selectedTab) {
      case 0:
        return <Explore />;
      case 1:
        return <MyEvents />;
      case 2:
        return <SavedEvents />;
      default:
        return null;
    }
  };

  // 👇 Interpolating position of underline
  const underlineLeft = underlineAnim.interpolate({
    inputRange: [0, 1, 2],
    outputRange: ["0%", `${tabWidthPercent}%`, `${tabWidthPercent * 2}%`],
  });

  return (
    <View style={styles.container}>
      <Header />

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <View style={styles.tabsWrapper}>
          {tabs.map((tab, index) => (
            <TouchableOpacity
              key={index}
              style={styles.tab}
              onPress={() => handleTabPress(index)}
            >
              <Text
                style={[
                  styles.tabText,
                  index === selectedTab && styles.activeTabText,
                ]}
              >
                {tab.label}
              </Text>
              {tab.count !== undefined && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{tab.count}</Text>
                </View>
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Underline */}
        <Animated.View
          style={[
            styles.underline,
            {
              width: `${tabWidthPercent}%`,
              left: underlineLeft,
            },
          ]}
        />
      </View>

      {/* SearchBar */}
      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <SearchBar
            placeholder="Search events..."
            onChangeText={(text) => console.log(text)}
          />
        </View>
        <FilterButton onPress={openFilters}/>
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

      
      <SectionSeparator />
      {/* Conditional Content */}
      <View style={styles.content}>{renderContent()}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
     flex: 1,
     backgroundColor: "white",
    },
  tabsContainer: {
    position: "relative",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
    height: verticalScale(48),

  },
  tabsWrapper: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: `${100 / 3}%`, // 3 equal tabs
    paddingVertical: verticalScale(12),
  },
  tabText: {
    fontSize: moderateScale(14),
    color: "#777",
    fontWeight: "600",
  },
  activeTabText: {
    color: "#EA2934",
    fontWeight: "700",
  },
  badge: {
    backgroundColor: "#777",
    marginLeft: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 12,
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "600",
  },
  underline: {
    position: "absolute",
    bottom: 0,
    height: 3,
    backgroundColor: "#EA2934",
    borderRadius: 2,
  },

  searchRow: {
    flexDirection: "row",         // 👈 places them side by side
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(10),
    marginTop: verticalScale(5),
  },
  searchContainer: {
    flex: 1,                      // 👈 takes remaining width
    marginRight: horizontalScale(8),  // 👈 gap between search bar and filter button
  },

});
