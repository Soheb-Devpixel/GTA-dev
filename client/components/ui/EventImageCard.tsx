import React from "react";
import { StyleSheet, Text, TouchableOpacity, View, Dimensions } from "react-native";
import { Image } from "expo-image";
import { MaterialIcons } from "@expo/vector-icons";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../../theme/Metrics";

const { width } = Dimensions.get("window");

//
// 🧩 Event Interface (matches backend API)
//
export interface Event {
  id?: string;
  eventName: string;
  description?: string;

  // ✅ New fields returned from backend
  startAtISO?: string | null;
  endAtISO?: string | null;
  dateRangeLabel?: string;

  venue?: string;
  capacity?: number;
  registrationFee?: number;
  attendeesCount?: number;
  interestedCount?: number;
  coverImageUrl?: string;
  createdBy?: string;
  createdDate?: string;
  updatedDate?: string;
  groupId?: string;
  status?: string;
  visibility?: string;
  rules?: string;
}

//
// 🧩 UI Props
//
interface EventWithUIFlags extends Event {
  isRegistered?: boolean;
  isSaved?: boolean;
}

interface EventImageCardProps {
  event: EventWithUIFlags;
  onBookmarkToggle?: (id?: string) => void;
}

//
// 🖼️ Component
//
export default function EventImageCard({ event, onBookmarkToggle }: EventImageCardProps) {
  const {
    id,
    eventName,
    coverImageUrl,
    venue,
    attendeesCount = 0,
    isRegistered = false,
    isSaved = false,
    dateRangeLabel = "", // e.g. "Dec 27–28, 2025"
  } = event;

  const safeId = id ?? eventName;

  return (
    <View style={styles.card}>
      {/* IMAGE SECTION */}
      <View style={styles.imageWrapper}>
        <Image
          source={
            typeof coverImageUrl === "string" && coverImageUrl.length > 0
              ? { uri: coverImageUrl }
              : require("../../assets/images/crown.png") // ✅ fallback image
          }
          style={styles.image}
        />

        {/* Top badges */}
        <View style={styles.badgeContainer}>
          {/* Attendees */}
          <View style={styles.attendeeBadge}>
            <MaterialIcons name="groups" size={moderateScale(22)} />
            <Text style={styles.attendeeText}>{attendeesCount}</Text>
          </View>

          {/* Bookmark / Registered */}
          {isRegistered ? (
            // ✅ Registered → non-touchable
            <View style={styles.iconBtn}>
              <MaterialIcons name="check-circle" size={moderateScale(24)} color="#EA2934" />
            </View>
          ) : (
            // ✅ Saved / Unsaved → touchable toggle
            <TouchableOpacity
              onPress={() => onBookmarkToggle && onBookmarkToggle(safeId)}
              style={styles.iconBtn}
              activeOpacity={0.7}
            >
              {isSaved ? (
                <MaterialIcons name="bookmark" size={moderateScale(24)} color="#EA2934" />
              ) : (
                <MaterialIcons name="bookmark-border" size={moderateScale(24)} />
              )}
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* INFO SECTION */}
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {eventName}
        </Text>

        {/* Date (already formatted by backend) */}
        {!!dateRangeLabel && (
          <View style={styles.row}>
            <MaterialIcons name="calendar-today" size={moderateScale(18)} />
            <Text style={styles.date} numberOfLines={1}>
              {dateRangeLabel}
            </Text>
          </View>
        )}

        {/* Location */}
        {!!venue && (
          <View style={styles.row}>
            <MaterialIcons name="location-on" size={moderateScale(18)} />
            <Text style={styles.location} numberOfLines={1}>
              {venue}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}

//
// 🎨 Styles
//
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
  imageWrapper: { position: "relative" },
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
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(6),
  },
  date: {
    fontSize: moderateScale(14),
    fontWeight: "500",
  },
  location: {
    fontSize: moderateScale(14),
    color: "#434343",
    fontWeight: "600",
    marginRight: horizontalScale(16),
  },
});
