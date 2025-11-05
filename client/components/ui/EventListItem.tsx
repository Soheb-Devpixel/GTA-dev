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

  // ✅ Format readable date
  const formatDate = (value?: any): string => {
    const date = toDate(value);
    if (!date || isNaN(date.getTime())) return "";
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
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
              <MaterialIcons
                name="event"
                size={moderateScale(28)}
                color="#EA2934"
              />
            </View>
          )}

          {/* Middle Details */}
          <View style={styles.details}>
            <Text style={styles.title}>{eventName}</Text>
            <Text style={styles.datetime}>{formatDate(startDate)}</Text>
            <Text style={styles.venue}>{venue}</Text>
          </View>

          {/* Right Side */}
          <View style={styles.right}>
            <View style={styles.attendees}>
              <MaterialIcons
                name="people"
                size={moderateScale(16)}
                color="#757575"
              />
              <Text style={styles.attendeeText}>{attendeesCount}</Text>
            </View>
            {isSaved && (
              <MaterialIcons
                name="bookmark"
                size={moderateScale(20)}
                color="#EA2934"
              />
            )}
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
  datetime: {
    fontSize: moderateScale(13),
    color: "#757575",
    marginTop: verticalScale(2),
  },
  venue: {
    fontSize: moderateScale(13),
    color: "#757575",
    marginTop: verticalScale(2),
  },
  right: {
    alignItems: "flex-end",
    justifyContent: "center",
  },
  attendees: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(4),
  },
  attendeeText: {
    fontSize: moderateScale(12),
    marginLeft: horizontalScale(4),
    color: "#757575",
  },
  divider: {
    height: 1,
    backgroundColor: "#E0E0E0",
  },
});
