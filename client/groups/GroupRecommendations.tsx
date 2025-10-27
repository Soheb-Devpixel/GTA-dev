import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import GroupCard from "@/components/ui/GroupCard"; // ✅ using your existing card
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

type Group = {
  image?: any;
  name: string;
  members: number;
  notifications: number;
  backgroundColor?: string; // for alternating tint colors
};

interface GroupRecommendationsProps {
  groups: Group[];
  title?: string;
  subtitle?: string;
  onPressGroup?: (group: Group) => void;
}

export default function GroupRecommendations({
  groups,
  title = "Recommendations",
  subtitle = "Based on your locations and interests",
  onPressGroup,
}: GroupRecommendationsProps) {
  const renderItem = ({ item }: { item: Group }) => (
    <GroupCard
      group={{
        ...item,
        image: item.image,
        name: item.name,
        members: item.members,
        notifications: item.notifications,
      }}
      onPress={() => onPressGroup?.(item)}
    />
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>

      {/* Grid of Group Cards */}
      <FlatList
        data={groups}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(20),
    backgroundColor: "#FFF",
  },
  header: {
    marginBottom: verticalScale(12),
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: "#434343",
  },
  subtitle: {
    fontSize: moderateScale(13),
    color: "#8E8E93",
    marginTop: verticalScale(4),
  },
  row: {
    justifyContent: "space-between",
    marginBottom: verticalScale(12),
  },
});
