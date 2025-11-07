import React from "react";
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Tab {
  key: string;
  label: string;
  count: number;
}

interface Props {
  tabs: Tab[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function TabsNotifications({ tabs, activeTab, setActiveTab }: Props) {
  return (
    <View style={styles.tabsContainer}>
      <Text style={styles.filterText}>Filter through your notifications</Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabScrollContent}
      >
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab.key}
            style={[styles.tab, activeTab === tab.key && styles.activeTab]}
            onPress={() => setActiveTab(tab.key)}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab.key && styles.activeText,
              ]}
            >
              {tab.label} ({tab.count})
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  tabsContainer: {
    paddingHorizontal: horizontalScale(16),
    paddingBottom: verticalScale(10),
    paddingTop: verticalScale(15),
  },
  filterText: {
    fontSize: moderateScale(14),
    color: "#555",
    marginBottom: verticalScale(8),
  },
  tabScrollContent: { paddingVertical: verticalScale(8) },
  tab: {
    backgroundColor: "#f2f2f2",
    borderRadius: moderateScale(18),
    height: verticalScale(36),
    paddingHorizontal: horizontalScale(14),
    marginRight: horizontalScale(8),
    alignItems: "center",
    justifyContent: "center",
  },
  activeTab: { backgroundColor: "#EA2934" },
  tabText: {
    fontSize: moderateScale(14),
    color: "#333",
    fontWeight: "500",
  },
  activeText: { color: "#fff" },
});
