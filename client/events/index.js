import React, { useState, useRef } from "react";
import {
  StyleSheet,
  View,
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
import Tabs from "@components/ui/Tabs";

export default function Events() {
  const [selectedTab, setSelectedTab] = useState(0);
  const [searchText, setSearchText] = useState(""); // 🔹 holds current search

  const tabs = [
    { label: "Explore" },
    { label: "My Events"},
    { label: "Saved Events"},
  ];

  const handleTabPress = (index) => { setSelectedTab(index); };

  const renderContent = () => {
    switch (selectedTab) {
      case 0:
        return <Explore searchText={searchText} />;
      case 1:
        return <MyEvents searchText={searchText} />;
      case 2:
        return <SavedEvents searchText={searchText} />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <Header />
      <Tabs tabs={tabs} onTabChange={handleTabPress} defaultIndex={selectedTab} />

      {/* 🔍 SearchBar */}
      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <SearchBar
            placeholder="Search events..."
            value={searchText}
            onChangeText={(text) => setSearchText(text)}
          />
        </View>
      </View>

      <SectionSeparator />

      {/* Content */}
      <View style={styles.content}>{renderContent()}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(10),
    marginTop: verticalScale(5),
  },
  searchContainer: {
    flex: 1,
    paddingHorizontal: horizontalScale(10),
  },
  content: {
    flex: 1,
  },
});
