import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ToastAndroid,
} from "react-native";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../../theme/Metrics";

interface DonationEventCardProps {
  type: string;
  name: string;
  raisedFund: number;
  targetFund: number;
  daysLeft: number;
  targetReachedPercent: number;
  isBookmarked: boolean;
  image: any;
  onBookmarkToggle?: () => void;
  onPress?: () => void;
}

export default function DonationEventsCard({
  type,
  name,
  raisedFund,
  targetFund,
  daysLeft,
  targetReachedPercent,
  isBookmarked,
  image,
  onBookmarkToggle,
  onPress,
}: DonationEventCardProps) {
  // ✅ Clamp progress between 0–100
  const safeProgress = Math.min(Math.max(targetReachedPercent, 0), 100);

  const handleBookmark = () => {
    if (onBookmarkToggle) {
      onBookmarkToggle();
      // ✅ Instant feedback
      ToastAndroid.show(
        isBookmarked
          ? "Removed from Saved Campaigns"
          : "Added to Saved Campaigns",
        ToastAndroid.SHORT
      );
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={onPress}
      style={styles.container}
    >
      {/* IMAGE + OVERLAYS */}
      <View style={styles.imageContainer}>
        <Image source={image} style={styles.image} resizeMode="cover" />

        {/* 🏷️ Category Tag */}
        {type ? (
          <View style={styles.tag}>
            <Text style={styles.tagText}>{type}</Text>
          </View>
        ) : null}

        {/* 🔖 Bookmark Button */}
        <TouchableOpacity
          style={styles.bookmarkBtn}
          onPress={handleBookmark}
          activeOpacity={0.7}
        >
          <Ionicons
            name={isBookmarked ? "bookmark" : "bookmark-outline"}
            size={moderateScale(22)}
            color="#FFB803"
          />
        </TouchableOpacity>
      </View>

      {/* DESCRIPTION */}
      <View style={styles.description}>
        <Text style={styles.name} numberOfLines={2}>
          {name}
        </Text>

        {/* 💰 Fund Info */}
        <View style={styles.fundsRow}>
          <Text style={styles.raised}>
            Raised: ₹{raisedFund.toLocaleString("en-IN")}
          </Text>
          <Text style={styles.target}>
            Target: ₹{targetFund.toLocaleString("en-IN")}
          </Text>
        </View>

        {/* 📊 Progress Bar */}
        <View style={styles.progressBar}>
          <View style={[styles.progress, { width: `${safeProgress}%` }]} />
        </View>

        {/* ⏰ Bottom Row */}
        <View style={styles.bottomRow}>
          <Text style={styles.percent}>{safeProgress}% target reached</Text>
          <View style={styles.daysLeft}>
            <Ionicons
              name="time-outline"
              size={moderateScale(14)}
              color="#FFB803"
            />
            <Text style={styles.daysText}>{daysLeft}d left</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

// 🎨 Styles
const styles = StyleSheet.create({
  container: {
    backgroundColor: "#fff",
    borderRadius: moderateScale(12),
    overflow: "hidden",
    marginVertical: verticalScale(6),
    elevation: 4, // Android shadow
    shadowColor: "#000", // iOS shadow
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(6),
    shadowOffset: { width: 0, height: verticalScale(2) },
  },
  imageContainer: {
    position: "relative",
    height: verticalScale(180),
  },
  image: {
    width: "100%",
    height: "100%",
    borderTopLeftRadius: moderateScale(12),
    borderTopRightRadius: moderateScale(12),
  },
  tag: {
    position: "absolute",
    top: verticalScale(14),
    left: horizontalScale(14),
    backgroundColor: "#fff",
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(20),
  },
  tagText: {
    color: "#EA2934",
    fontSize: moderateScale(13),
    fontWeight: "600",
  },
  bookmarkBtn: {
    position: "absolute",
    top: verticalScale(12),
    right: horizontalScale(18),
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: moderateScale(20),
    padding: moderateScale(4),
    elevation: 3,
  },
  description: {
    padding: moderateScale(12),
  },
  name: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#1C1B1F",
    marginBottom: verticalScale(8),
  },
  fundsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: verticalScale(6),
  },
  raised: { fontSize: moderateScale(13), color: "#333" },
  target: { fontSize: moderateScale(13), color: "#999" },
  progressBar: {
    height: verticalScale(6),
    backgroundColor: "#eee",
    borderRadius: moderateScale(3),
    overflow: "hidden",
    marginBottom: verticalScale(6),
  },
  progress: {
    height: "100%",
    backgroundColor: "#EA2934",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  percent: {
    fontSize: moderateScale(12),
    color: "#EA2934",
    fontWeight: "500",
  },
  daysLeft: { flexDirection: "row", alignItems: "center" },
  daysText: {
    fontSize: moderateScale(12),
    color: "#FFB803",
    marginLeft: horizontalScale(4),
  },
});
