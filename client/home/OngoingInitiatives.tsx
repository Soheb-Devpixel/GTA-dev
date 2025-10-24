import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import InitiativeCard from "../components/ui/InitiativeCard";

type Initiative = {
  id: string | number;
  title: string;
  raised: number;
  target: number;
  daysLeft: number;
  image?: any;
  bookmarked?: boolean;
};

type Props = {
  initiatives: Initiative[];
  onPressViewAll?: () => void;
};

export default function OngoingInitiatives({ initiatives, onPressViewAll }: Props) {
  // state to track bookmark toggles
  const [data, setData] = useState(initiatives);

  const handleBookmarkToggle = (id: string | number) => {
    setData(prev =>
      prev.map(item =>
        item.id === id ? { ...item, bookmarked: !item.bookmarked } : item
      )
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>On Going Initiatives</Text>
          <Text style={styles.subtitle}>
            List of all the live campaigns under GTA
          </Text>
        </View>

        <TouchableOpacity style={styles.viewAllRow} onPress={onPressViewAll}>
          <Text style={styles.viewAll}>View All</Text>
          <MaterialIcons name="chevron-right" size={18} color="#1C1C1E" />
        </TouchableOpacity>
      </View>

      {/* Initiatives List */}
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <InitiativeCard
            initiative={item}
            onToggleBookmark={() => handleBookmarkToggle(item.id)}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(8),
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: verticalScale(8),
  },
  title: {
    fontSize: moderateScale(18),
    fontWeight: "800",
    color: "#434343",
  },
  subtitle: {
    marginTop: verticalScale(4),
    fontSize: moderateScale(13),
    color: "#8E8E93",
  },
  viewAllRow: { flexDirection: "row", alignItems: "center" },
  viewAll: {
    fontSize: moderateScale(14),
    fontWeight: "700",
    color: "#1C1C1E",
  },
});
