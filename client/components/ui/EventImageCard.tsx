import React from "react";
import { StyleSheet, Text, TouchableOpacity, View, Dimensions } from "react-native";
import { Image } from "expo-image";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, moderateScale, verticalScale } from "../../theme/Metrics";

const { width } = Dimensions.get("window");

type EventType = {
  id: string;
  image: any;
  title: string;
  venue: string;
  location: string;
  date: string;
  isRegistered: boolean;
  isSaved: boolean;
  attendees: number;
};

interface EventImageCardProps {
  event: EventType;
  onBookmarkToggle?: (id: string) => void;
}

export default function EventImageCard({ event, onBookmarkToggle }: EventImageCardProps) {
  const { id, image, title, venue, location, date, isRegistered, isSaved, attendees } = event;

  return (
    <View style={styles.card}>
      {/* IMAGE SECTION */}
      <View style={styles.imageWrapper}>
        <Image source={image} style={styles.image} />

        {/* Top badges */}
        <View style={styles.badgeContainer}>
          {/* Attendees */}
          <View style={styles.attendeeBadge}>
            <MaterialIcons name="groups" size={moderateScale(24)} color="#000" />
            <Text style={styles.attendeeText}>{attendees}</Text>
          </View>

          {/* Right badge */}
          <TouchableOpacity
            onPress={() => onBookmarkToggle && onBookmarkToggle(id)}
            style={styles.iconBtn}
          >
            {isRegistered ? (
              <MaterialIcons name="check-circle" size={moderateScale(24)} color="#EA2934" />
            ) : isSaved ? (
              <MaterialIcons name="bookmark" size={moderateScale(24)} color="#EA2934" />
            ) : (
              <MaterialIcons name="bookmark-border" size={moderateScale(24)} color="#000" />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* INFO SECTION */}
      <View style={styles.info}>
        <Text style={styles.title}>{title}</Text>

        {/* Date */}
        <View style={styles.row}>
          <MaterialIcons name="calendar-today" size={moderateScale(16)} color="#000" />
          <Text style={styles.date}>{date}</Text>
        </View>

        {/* Venue */}
        <View style={styles.row}>
          <MaterialIcons name="location-on" size={moderateScale(16)} color="#000" />
          <Text style={styles.venue}>
            {venue}, {location}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: width - horizontalScale(24), // responsive width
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
    fontSize: moderateScale(20),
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
  },
  venue: {
    fontSize: moderateScale(14),
    color: "#434343",
    fontWeight: "600",
  },
});
