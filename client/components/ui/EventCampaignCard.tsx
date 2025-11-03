import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { ProgressBar } from "react-native-paper";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../../theme/Metrics";

type EventCampaignCardProps = {
  image: any;
  title: string;
  raisedFund: number;
  targetFund: number;
  daysLeft: number;
  isBookmarked?: boolean;
  onBookmarkToggle?: () => void;
  onPress?: () => void;
};

export default function EventCampaignCard({
  image,
  title,
  raisedFund,
  targetFund,
  daysLeft,
  isBookmarked = false,
  onBookmarkToggle,
  onPress,
}: EventCampaignCardProps) {
  const progress = raisedFund / targetFund;
  const percentage = Math.round(progress * 100);

  const progressColor =
    percentage < 50 ? "#EA2934" : percentage < 80 ? "#FFB803" : "#3FBF62";

  // ✅ Format currency in INR style
  const formatINR = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.8}>
      <View style={styles.card}>
        <Image source={image} style={styles.image} />
        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>

          {/* ✅ Rupee formatted Raised & Target values */}
          <View style={styles.amountRow}>
            <Text style={styles.amountText}>
              Raised: {formatINR(raisedFund)}
            </Text>
            <Text style={styles.amountText}>
              Target: {formatINR(targetFund)}
            </Text>
          </View>

          <ProgressBar
            progress={progress}
            color={progressColor}
            style={styles.progressBar}
          />

          <View style={styles.footerRow}>
            <Text style={[styles.statusText, { color: progressColor }]}>
              {percentage}% target reached
            </Text>
            <View style={styles.rightRow}>
              <MaterialIcons
                name="timer"
                size={moderateScale(16)}
                color="#FFB803"
              />
              <Text style={styles.daysLeft}>{daysLeft}d left</Text>
              <TouchableOpacity onPress={onBookmarkToggle}>
                <MaterialIcons
                  name={isBookmarked ? "bookmark" : "bookmark-border"}
                  size={moderateScale(18)}
                  color="#FFB803"
                  style={{ marginLeft: horizontalScale(8) }}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderRadius: moderateScale(12),
    overflow: "hidden",
    marginBottom: verticalScale(12),
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(4),
    shadowOffset: { width: 0, height: verticalScale(1) },
    borderWidth: 0.5,
    backgroundColor: "#fff",
  },
  image: {
    width: "30%",
    aspectRatio: 1,
    borderTopLeftRadius: moderateScale(12),
    borderBottomLeftRadius: moderateScale(12),
    resizeMode: "cover",
  },
  content: {
    flex: 1,
    paddingVertical: verticalScale(10),
    paddingHorizontal: horizontalScale(10),
    justifyContent: "center",
  },
  title: {
    fontWeight: "600",
    fontSize: moderateScale(15),
    color: "#222",
  },
  amountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: verticalScale(4),
  },
  amountText: {
    fontSize: moderateScale(13),
    color: "#666",
  },
  progressBar: {
    height: verticalScale(6),
    borderRadius: moderateScale(3),
    backgroundColor: "#eee",
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: verticalScale(6),
  },
  statusText: {
    fontSize: moderateScale(12),
    fontWeight: "500",
  },
  rightRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  daysLeft: {
    marginLeft: horizontalScale(4),
    fontSize: moderateScale(12),
    color: "#FFB803",
    fontWeight: "500",
  },
});
