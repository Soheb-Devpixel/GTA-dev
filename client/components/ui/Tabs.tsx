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
              style={[styles.tabButton, { flex: 1 }]}
              onPress={() => handlePress(index)}
              activeOpacity={0.7}
            >
              <View style={styles.tabContent}>
                <Text
                  style={[styles.label, isActive && styles.activeLabel]}
                  numberOfLines={1}
                >
                  {tab.label}
                </Text>
                {tab.count !== undefined && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{tab.count}</Text>
                  </View>
                )}
              </View>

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
    borderBottomWidth: verticalScale(1),
    borderBottomColor: "#EDEDED",
    backgroundColor: "#FFFFFF",
    paddingHorizontal: horizontalScale(12),
  },
  tabRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  tabButton: {
    alignItems: "center",
    justifyContent: "center",
  },
  tabContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(10),
  },
  label: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#9A9A9A",
    marginRight: horizontalScale(4),
  },
  activeLabel: {
    color: Colors.red500, // #EA2934
  },
  badge: {
    backgroundColor: "#E0E0E0",
    borderRadius: moderateScale(12),
    paddingHorizontal: horizontalScale(6),
    paddingVertical: verticalScale(1),
  },
  badgeText: {
    fontSize: moderateScale(12),
    fontWeight: "600",
    color: "#434343",
  },
  underline: {
    height: verticalScale(2),
    backgroundColor: Colors.red500,
    width: "60%", // Slightly shorter underline for better balance
    borderRadius: moderateScale(2),
    marginTop: verticalScale(4),
  },
});
