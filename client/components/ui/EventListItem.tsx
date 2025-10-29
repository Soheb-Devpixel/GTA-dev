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

interface EventListItemProps {
  image?: any;
  title: string;
  date: string;
  time: string;
  venue: string;
  location: string;
  attendees: number;
  isSaved?: boolean;
  id: number; // 👈 added for navigation
}

export default function EventListItem({
  image,
  title,
  date,
  time,
  venue,
  location,
  attendees,
  isSaved = false,
  id,
}: EventListItemProps) {
  const router = useRouter();

const handlePress = () => {
  router.push({
    pathname: "../event-details/[id]",  // ✅ correct
    params: {
      id,
      event: JSON.stringify({
        id,
        title,
        date,
        time,
        venue,
        location,
        attendees,
        isSaved,
      }),
    },
  });
};


  return (
    <TouchableOpacity onPress={handlePress} activeOpacity={0.8}>
      <View style={styles.wrapper}>
        <View style={styles.container}>
          {/* Left Thumbnail / Icon */}
          {image ? (
            <Image source={image} style={styles.thumbnail} />
          ) : (
            <View style={styles.iconWrapper}>
              <MaterialIcons
                name="handshake"
                size={moderateScale(28)}
                color="#EA2934"
              />
            </View>
          )}

          {/* Middle Details */}
          <View style={styles.details}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.datetime}>
              {date} | {time}
            </Text>
            <Text style={styles.venue}>
              {venue}, {location}
            </Text>
          </View>

          {/* Right Side */}
          <View style={styles.right}>
            <View style={styles.attendees}>
              <MaterialIcons
                name="people"
                size={moderateScale(16)}
                color="#757575"
              />
              <Text style={styles.attendeeText}>{attendees}</Text>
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
    width: horizontalScale(50),
    height: verticalScale(50),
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
