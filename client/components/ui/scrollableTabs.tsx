import React, { useState } from "react";
import {
  ScrollView,
  TouchableOpacity,
  Text,
  View,
  StyleSheet,
} from "react-native";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "@/theme/Metrics";
import { Colors } from "@/theme/color";

interface ScrollableTabsProps {
  tabs: string[];
  defaultIndex?: number;
  onTabChange?: (index: number) => void;
}

export default function ScrollableTabs({
  tabs,
  defaultIndex = 0,
  onTabChange,
}: ScrollableTabsProps) {
  const [selectedIndex, setSelectedIndex] = useState(defaultIndex);

  const handlePress = (index: number) => {
    setSelectedIndex(index);
    if (onTabChange) onTabChange(index);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {tabs.map((tab, index) => {
          const isActive = index === selectedIndex;
          return (
            <TouchableOpacity
              key={index}
              style={[
                styles.tabButton,
                isActive ? styles.activeTab : styles.inactiveTab,
              ]}
              onPress={() => handlePress(index)}
              activeOpacity={0.8}
            >
              <Text
                style={[styles.tabText, isActive ? styles.activeText : styles.inactiveText]}
              >
                {tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    paddingVertical: verticalScale(6),
  },
  scrollContainer: {
    flexDirection: "row",
    paddingHorizontal: horizontalScale(12),
  },
  tabButton: {
    paddingVertical: verticalScale(8),
    paddingHorizontal: horizontalScale(16),
    borderRadius: moderateScale(20),
    marginRight: horizontalScale(8),
    justifyContent: "center",
    alignItems: "center",
  },
  activeTab: {
    backgroundColor: Colors.red500 || "#EA2934", // fallback if color file missing
  },
  inactiveTab: {
    backgroundColor: "#F2F2F2",
  },
  tabText: {
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  activeText: {
    color: "#fff",
  },
  inactiveText: {
    color: "#555",
  },
});
