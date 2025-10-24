import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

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
  initiative: Initiative;
  onToggleBookmark: () => void;
};

export default function InitiativeCard({ initiative, onToggleBookmark }: Props) {
  const { title, raised, target, daysLeft, image, bookmarked } = initiative;

  // 🧮 Calculate progress %
  const percentage = Math.min(100, Math.round((raised / target) * 100));

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      {/* Top Row */}
      <View style={styles.topRow}>
        {/* Image or fallback */}
        <View style={styles.thumbContainer}>
          {image ? (
            <Image source={image} style={styles.thumb} resizeMode="cover" />
          ) : (
            <View style={styles.fallbackThumb}>
              <MaterialIcons name="groups" size={30} color="#C89A0E" />
            </View>
          )}
        </View>

        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {title}
          </Text>

          {/* Raised / Target */}
          <View style={styles.amountRow}>
            <Text style={styles.raised}>
              Raised: <Text style={styles.amountText}>${raised.toLocaleString()}</Text>
            </Text>
            <Text style={styles.target}>
              Target: <Text style={styles.amountText}>${target.toLocaleString()}</Text>
            </Text>
          </View>
        </View>

        <TouchableOpacity onPress={onToggleBookmark}>
          <MaterialIcons
            name={bookmarked ? "bookmark" : "bookmark-border"}
            size={22}
            color="#C89A0E"
          />
        </TouchableOpacity>
      </View>

      {/* Progress bar */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${percentage}%` }]} />
      </View>

      {/* Bottom row */}
      <View style={styles.bottomRow}>
        <View style={styles.targetRow}>
          <MaterialIcons
            name="radio-button-checked"
            size={16}
            color="#E53935"
          />
          <Text style={styles.percentageText}>{percentage}% target reached</Text>
        </View>

        <View style={styles.deadlineRow}>
          <MaterialIcons
            name="hourglass-bottom"
            size={16}
            color="#C89A0E"
          />
          <Text style={styles.deadlineText}>{daysLeft}d left</Text>
        </View>
      </View>

      <View style={styles.divider} />
    </TouchableOpacity>
  );
}

const THUMB_SIZE = horizontalScale(50);

const styles = StyleSheet.create({
  card: { paddingVertical: verticalScale(12) },
  topRow: { flexDirection: "row", alignItems: "flex-start", gap: horizontalScale(12) },

  thumbContainer: {
    width: THUMB_SIZE,
    height: THUMB_SIZE,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: "#FFF5D6",
  },
  thumb: { width: "100%", height: "100%" },
  fallbackThumb: { flex: 1, alignItems: "center", justifyContent: "center" },

  cardTitle: {
    fontSize: moderateScale(15),
    fontWeight: "700",
    color: "#1C1C1E",
    marginBottom: verticalScale(4),
  },

  amountRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  raised: { fontSize: 13, color: "#555" },
  target: { fontSize: 13, color: "#555" },
  amountText: { fontWeight: "600", color: "#000" },

  progressTrack: {
    height: 4,
    backgroundColor: "#E5E5EA",
    borderRadius: 2,
    marginTop: verticalScale(8),
    marginBottom: verticalScale(6),
  },
  progressFill: {
    height: 4,
    backgroundColor: "#E53935",
    borderRadius: 2,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  targetRow: { flexDirection: "row", alignItems: "center", gap: horizontalScale(4) },
  percentageText: { fontSize: 13, color: "#E53935", fontWeight: "600" },

  deadlineRow: { flexDirection: "row", alignItems: "center", gap: horizontalScale(4) },
  deadlineText: { fontSize: 13, color: "#C89A0E", fontWeight: "600" },

  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: "#E5E5EA",
    marginTop: verticalScale(10),
  },
});
