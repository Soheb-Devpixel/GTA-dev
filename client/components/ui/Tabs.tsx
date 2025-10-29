import { Colors } from "@/theme/color";
import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../../theme/Metrics";

interface TabItem {
  label: string;
  count?: number;
}

interface TabsProps {
  tabs: TabItem[];
  defaultIndex?: number;
  onTabChange?: (index: number) => void;
}

export default function Tabs({
  tabs,
  defaultIndex = 0,
  onTabChange,
}: TabsProps) {
  const [selectedIndex, setSelectedIndex] = useState(defaultIndex);

  const handlePress = (index: number) => {
    setSelectedIndex(index);
    if (onTabChange) onTabChange(index);
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabRow}>
        {tabs.map((tab, index) => {
          const isActive = index === selectedIndex;
          return (
            <TouchableOpacity
              key={index}
              style={styles.tabButton}
              onPress={() => handlePress(index)}
              activeOpacity={0.7}
            >
              {/* Label + Badge */}
              <View style={styles.tabContent}>
                <Text
                  style={[styles.label, isActive && styles.activeLabel]}
                  numberOfLines={1}
                >
                  {tab.label}
                </Text>

                {tab.count !== undefined && (
                  <View
                    style={[
                      styles.badge,
                      isActive && styles.activeBadge,
                    ]}
                  >
                    <Text
                      style={[
                        styles.badgeText,
                        isActive && styles.activeBadgeText,
                      ]}
                    >
                      {tab.count}
                    </Text>
                  </View>
                )}
              </View>

              {/* Red underline for active tab */}
              {isActive && <View style={styles.underline} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
    container: {
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EDEDED",

    // ✅ Subtle black shadow at the bottom
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 4,
    elevation: 3, // for Android
  },
  tabRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingTop:horizontalScale(12)
  },
  tabButton: {
    width: "33.33%", // Each tab takes exactly one-third width
    alignItems: "center",
    justifyContent: "center",
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(14),
  },
  tabContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: horizontalScale(4),
  },
  label: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#757575",
  },
  activeLabel: {
    color: Colors.red500 || "#EA2934",
    fontWeight: "700",
    fontSize:moderateScale(16)
  },
  badge: {
    backgroundColor: "#E0E0E0",
    borderRadius: moderateScale(12),
    paddingHorizontal: horizontalScale(5),
    paddingVertical: verticalScale(1),
    alignItems: "center",
    justifyContent: "center",
  },
  activeBadge: {
    backgroundColor: Colors.red500 || "#EA2934",
  },
  badgeText: {
    fontSize: moderateScale(14),
    fontWeight: "700",
    color: "#434343",
  },
  activeBadgeText: {
    color: "#FFFFFF",
  },
  underline: {
    position: "absolute",
    bottom: 0,
    height: verticalScale(4),
    backgroundColor: Colors.red500 || "#EA2934",
    width: horizontalScale(134), // Red line spans 1/3 of tab width
    borderRadius: moderateScale(2),
  },
});
