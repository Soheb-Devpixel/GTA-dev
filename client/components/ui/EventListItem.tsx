import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
} from "react-native";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../../theme/Metrics";
import { useRouter } from "expo-router";
import { Event } from "@services/eventServices"; // ✅ import backend type

// Extend Event for optional UI-only flag
interface EventListItemProps extends Event {
  isSaved?: boolean;
}

export default function EventListItem({
  id,
  eventName,
  coverImageUrl,
  venue = "Location TBD",
  startDate,
  attendeesCount = 0,
  isSaved = false,
  city,
  endDate,
}: EventListItemProps) {
  const router = useRouter();

  // ✅ fallback ID ensures navigation always has a valid param
  const safeId = id ?? eventName;

  // ✅ Convert Firestore Timestamp, Date, or String → JS Date
  const toDate = (value?: any): Date | null => {
    if (!value) return null;
    if (value instanceof Date) return value;
    if (typeof value?.toDate === "function") return value.toDate(); // Firestore Timestamp
    if (typeof value === "string") return new Date(value);
    if (typeof value === "object" && "_seconds" in value)
      return new Date(value._seconds * 1000);
    return null;
  };

  const formatDateRange = (startDate?: any, endDate?: any): string => {
    const start = toDate(startDate);
    const end = toDate(endDate);
    if (!start && !end) return "TBD";
    if (!end || !start)
      return (
        start?.toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }) || "TBD"
      );
    if (
      start.getFullYear() === end.getFullYear() &&
      start.getMonth() === end.getMonth() &&
      start.getDate() === end.getDate()
    ) {
      return `${start.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })}`;
    }
    if (
      start.getFullYear() === end.getFullYear() &&
      start.getMonth() === end.getMonth()
    ) {
      return `${start.toLocaleDateString("en-US", {
        month: "short",
      })} ${start.getDate()} to ${end.getDate()}, ${start.getFullYear()}`;
    }
    return `${start.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })} – ${end.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    })}`;
  };

  const handlePress = () => {
    router.push({
      pathname: "../event-details/[id]",
      params: {
        id: safeId,
        event: JSON.stringify({
          id: safeId,
          eventName,
          coverImageUrl,
          venue,
          startDate,
          attendeesCount,
          isSaved,
        }),
      },
    });
  };

  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
      <View style={styles.wrapper}>
        <View style={styles.container}>
          {/* Left Image */}
          {coverImageUrl ? (
            typeof coverImageUrl === "string" ? (
              <Image source={{ uri: coverImageUrl }} style={styles.thumbnail} />
            ) : (
              <Image source={coverImageUrl} style={styles.thumbnail} />
            )
          ) : (
            <View style={styles.iconWrapper}>
              <MaterialIcons name="event" size={moderateScale(28)} color="#EA2934" />
            </View>
          )}

          {/* Middle Details */}
          <View style={styles.details}>
            <Text style={styles.title}>{eventName}</Text>

            {/* ✅ Date row with calendar icon */}
            <View style={styles.dateRow}>
              <MaterialIcons
                name="calendar-today"
                size={moderateScale(18)}
                color="#757575"
                style={{ marginRight: horizontalScale(4) }}
              />
              <Text style={styles.datetime}>{formatDateRange(startDate, endDate)}</Text>
            </View>

            {/* ✅ City row with location icon */}
            <View style={styles.locationRow}>
              
              <MaterialIcons
                name="location-on"
                size={moderateScale(20)}
                color="#757575"
                style={{ marginRight: horizontalScale(4) }}
              />
              <Text style={styles.venue}>{city || "Location TBD"}</Text>
            </View>
          </View>
        </View>

        {/* Divider */}
        <View style={styles.divider} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginHorizontal: horizontalScale(16),
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(10),
  },
  thumbnail: {
    width: horizontalScale(72),
    height: verticalScale(72),
    borderRadius: moderateScale(10),
    resizeMode: "cover",
    marginRight: horizontalScale(12),
  },
  iconWrapper: {
    width: horizontalScale(50),
    height: verticalScale(50),
    borderRadius: moderateScale(10),
    backgroundColor: "#FEE2E2",
    justifyContent: "center",
    alignItems: "center",
    marginRight: horizontalScale(12),
  },
  details: {
    flex: 1,
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: "#1C1B1F",
  },
  dateRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(4),
  },
  datetime: {
    fontSize: moderateScale(13),
    color: "#757575",
    fontWeight: "500",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: verticalScale(4),
  },
  venue: {
    fontSize: moderateScale(13),
    color: "#757575",
    fontWeight: "500",
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
  },
});
