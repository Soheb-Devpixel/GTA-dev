import React from "react";
import { StyleSheet, Text, TouchableOpacity, View, Dimensions } from "react-native";
import { Image } from "expo-image";
import { MaterialIcons } from "@expo/vector-icons";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../../theme/Metrics";
import { Event } from "@services/eventServices";

const { width } = Dimensions.get("window");

interface EventImageCardProps {
  event: Event & {
    isRegistered?: boolean;
    isSaved?: boolean;
  };
  onBookmarkToggle?: (id?: string) => void;
}

export default function EventImageCard({ event, onBookmarkToggle }: EventImageCardProps) {
  const {
    id,
    eventName,
    coverImageUrl,
    venue ,
    startDate,
    endDate,
    attendeesCount = 0,
    isRegistered = false,
    isSaved = false,
  } = event;

  const safeId = id ?? eventName;
// ✅ Convert Firestore Timestamp, Date, or String to Date object
const toDate = (value?: any): Date | undefined => {
  if (!value) return undefined;
  if (value instanceof Date) return value;
  if (typeof value?.toDate === "function") return value.toDate(); // Firestore Timestamp
  if (typeof value === "string") return new Date(value);
  if (typeof value === "object" && "_seconds" in value) {
    return new Date(value._seconds * 1000 + (value._nanoseconds ?? 0) / 1_000_000);
  }
  return undefined;
};

// ✅ Format single date safely
const formatDate = (date?: Date): string => {
  if (!date || isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

// ✅ Smart range display ("Dec 27–28, 2025" or "Dec 30, 2025 – Jan 2, 2026")
const getDisplayDate = (): string => {
  const start = toDate(startDate);
  const end = toDate(endDate);

  if (!start && !end) return "";
  if (!start) return formatDate(end);
  if (!end) return formatDate(start);

  // same day
  if (
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth() &&
    start.getDate() === end.getDate()
  ) {
    return formatDate(start);
  }

  // same month & year → "Dec 27–28, 2025"
  if (
    start.getMonth() === end.getMonth() &&
    start.getFullYear() === end.getFullYear()
  ) {
    return `${start.toLocaleDateString("en-US", {
      month: "short",
    })} ${start.getDate()}–${end.getDate()}, ${start.getFullYear()}`;
  }

  // different months or years → "Dec 30, 2025 – Jan 2, 2026"
  return `${formatDate(start)} – ${formatDate(end)}`;
};


  return (
    <View style={styles.card}>
      {/* IMAGE SECTION */}
      <View style={styles.imageWrapper}>
        <Image
          source={
            typeof coverImageUrl === "string"
              ? { uri: coverImageUrl }
              : require("../../assets/images/crown.png") // ✅ fallback
          }
          style={styles.image}
        />

        {/* Top badges */}
        <View style={styles.badgeContainer}>
          {/* Attendees */}
          <View style={styles.attendeeBadge}>
            <MaterialIcons name="groups" size={moderateScale(22)} color="#000" />
            <Text style={styles.attendeeText}>{attendeesCount}</Text>
          </View>

          {/* Bookmark / Registered */}
          <TouchableOpacity
            onPress={() => onBookmarkToggle && onBookmarkToggle(id)}
            style={styles.iconBtn}
            activeOpacity={0.7}
          >
            {isRegistered ? (
              <MaterialIcons
                name="check-circle"
                size={moderateScale(24)}
                color="#EA2934"
              />
            ) : isSaved ? (
              <MaterialIcons
                name="bookmark"
                size={moderateScale(24)}
                color="#EA2934"
              />
            ) : (
              <MaterialIcons
                name="bookmark-border"
                size={moderateScale(24)}
                color="#000"
              />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* INFO SECTION */}
      <View style={styles.info}>
        <Text style={styles.title}>{eventName}</Text>

        {/* ✅ Smart Date Display */}
        <View style={styles.row}>
          <MaterialIcons
            name="calendar-today"
            size={moderateScale(18)}
            color="#000"
          />
          <Text style={styles.date}>{getDisplayDate()}</Text>
        </View>

        {/* Location */}
        <View style={styles.row}>
          <MaterialIcons
            name="location-on"
            size={moderateScale(18)}
            color="#000"
          />
          <Text style={styles.location}>{venue}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: width - horizontalScale(24),
    backgroundColor: "#FFF",
    borderRadius: moderateScale(12),
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: moderateScale(6),
    shadowOffset: { width: 0, height: verticalScale(3) },
    elevation: 4,
    overflow: "hidden",
  },
  imageWrapper: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: verticalScale(160),
    backgroundColor: "#F8EDEE",
  },
  badgeContainer: {
    position: "absolute",
    top: verticalScale(8),
    left: horizontalScale(8),
    right: horizontalScale(8),
    flexDirection: "row",
    justifyContent: "space-between",
  },
  attendeeBadge: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderRadius: moderateScale(8),
    paddingHorizontal: horizontalScale(8),
    paddingVertical: verticalScale(4),
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  attendeeText: {
    fontSize: moderateScale(14),
    color: "#000",
    fontWeight: "600",
    marginLeft: horizontalScale(4),
  },
  iconBtn: {
    backgroundColor: "#FFF",
    borderRadius: moderateScale(8),
    padding: moderateScale(4),
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 2,
  },
  info: {
    padding: moderateScale(12),
    flexDirection: "column",
    gap: verticalScale(6),
  },
  title: {
    fontSize: moderateScale(18),
    fontWeight: "700",
    color: "#000",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(6),
  },
  date: {
    fontSize: moderateScale(14),
    color: "#000",
    fontWeight: "500",
  },
  location: {
    fontSize: moderateScale(14),
    color: "#434343",
    fontWeight: "600",
    marginRight: horizontalScale(16),
  },
});
