import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  useWindowDimensions,
} from "react-native";
import { useRouter } from "expo-router";
import GroupCard from "@/components/ui/GroupCard";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

type Group = {
  image?: any;
  name: string;
  members: number;
  notifications: number;
  backgroundColor?: string;
};

interface GroupRecommendationsProps {
  groups: Group[];
  title?: string;
  subtitle?: string;
}

export default function GroupRecommendations({
  groups,
  title = "Recommendations",
  subtitle = "Based on your locations and interests",
}: GroupRecommendationsProps) {
  const { width } = useWindowDimensions();
  const [currentIndex, setCurrentIndex] = useState(0);
  const router = useRouter(); // ✅ navigation hook

  // group into columns of 2 per column
  const columns: Group[][] = [];
  for (let i = 0; i < groups.length; i += 2) {
    columns.push(groups.slice(i, i + 2));
  }

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / (width * 0.55));
    setCurrentIndex(index);
  };

  const handleGroupPress = (group: Group) => {
    console.log("called")
    router.push({
      pathname: "../group_screens/[group]",
      params: { group: group.name },
    });
  };

  const renderColumn = ({ item }: { item: Group[] }) => (
    <View style={styles.column}>
      {item.map((group, idx) => (
        <TouchableOpacity
          key={idx}
          activeOpacity={0.85}
          style={styles.cardTouchable}
          onPress={() => handleGroupPress(group)}
        >
          <GroupCard group={group} />
        </TouchableOpacity>
      ))}
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      </View>

      {/* Horizontal scrolling grid */}
      <FlatList
        data={columns}
        renderItem={renderColumn}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        contentContainerStyle={styles.flatListContent}
      />

      {/* Pagination dots */}
      <View style={styles.dotsContainer}>
        {columns.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentIndex === index && styles.activeDot,
            ]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#FFF",
    paddingTop: verticalScale(8),
    paddingBottom: verticalScale(16),
  },
  header: {
    paddingHorizontal: horizontalScale(16),
    marginBottom: verticalScale(8),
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
  flatListContent: {
    paddingHorizontal: horizontalScale(16),
  },
  column: {
    flexDirection: "column",
    justifyContent: "space-between",
    marginRight: horizontalScale(12),
  },
  cardTouchable: {
    marginBottom: verticalScale(10), // space between stacked cards
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: verticalScale(6),
  },
  dot: {
    width: horizontalScale(6),
    height: horizontalScale(6),
    borderRadius: horizontalScale(3),
    backgroundColor: "#D9D9D9",
    marginHorizontal: horizontalScale(4),
  },
  activeDot: {
    backgroundColor: "#EA2934",
    width: horizontalScale(8),
    height: horizontalScale(8),
  },
});
