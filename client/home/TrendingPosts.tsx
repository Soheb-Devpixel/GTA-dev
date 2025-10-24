import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import TrendingPost, { Post } from "../components/ui/TrendingPost";

type TrendingPostsProps = {
  posts: Post[];
  onPressViewAll?: () => void;
  onPressPost?: (post: Post) => void;
};

export default function TrendingPosts({
  posts,
  onPressViewAll,
  onPressPost,
}: TrendingPostsProps) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>Trending Posts</Text>
          <Text style={styles.subtitle}>Checkout the trending posts</Text>
        </View>

        <TouchableOpacity style={styles.viewAllRow} onPress={onPressViewAll}>
          <Text style={styles.viewAll}>View All</Text>
          <MaterialIcons name="chevron-right" size={18} color="#1C1C1E" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={posts}
        keyExtractor={(item) => String(item.id)}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <TrendingPost post={item} onPress={onPressPost} />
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
