import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import TrackProgressList from "./TrackProgressList";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

export default function RequestsScreen() {
  const [activeTab, setActiveTab] = useState<"Pending" | "Accepted" | "Rejected">("Pending");

const pendingGroups = [
  { id: "1", name: "GTA CityName", type: "public" as const },
  { id: "2", name: "GTA CityName", type: "private" as const },
  { id: "3", name: "GTA CityName", type: "public" as const },
];

const acceptedGroups = [
  { id: "4", name: "GTA Hyderabad", type: "public" as const },
  { id: "5", name: "GTA Bangalore", type: "private" as const },
];

const rejectedGroups: any[] = [];


  const renderTabContent = () => {
    switch (activeTab) {
      case "Pending":
        return <TrackProgressList data={pendingGroups} />;
      case "Accepted":
        return <TrackProgressList data={acceptedGroups} />;
      case "Rejected":
        return <TrackProgressList data={rejectedGroups} />;
    }
  };

  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabRow}>
        {["Pending", "Accepted", "Rejected"].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab as any)}
            style={[
              styles.tab,
              activeTab === tab && styles.activeTab,
            ]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView>{renderTabContent()}</ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  tabRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#F5F5F5",
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(8),
    marginHorizontal: horizontalScale(16),
    marginTop: verticalScale(10),
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(6),
    marginHorizontal: horizontalScale(4),
  },
  activeTab: {
    backgroundColor: "#EA2934",
  },
  tabText: {
    color: "#555",
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  activeTabText: {
    color: "#fff",
  },
});
