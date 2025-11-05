import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "@/theme/Metrics";
import { fetchAttendees, Attendee } from "@/services/eventServices";

interface PeopleAttendingProps {
  eventId: string;
  onViewAll?: () => void;
}

export default function PeopleAttending({ eventId, onViewAll }: PeopleAttendingProps) {
  const [attendees, setAttendees] = useState<Attendee[]>([]);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch attendees when eventId changes
  useEffect(() => {
    const loadAttendees = async () => {
      try {
        const data = await fetchAttendees(eventId);
        setAttendees(data);
      } catch (err) {
        console.error("❌ Error loading attendees:", err);
      } finally {
        setLoading(false);
      }
    };

    if (eventId) loadAttendees();
  }, [eventId]);

  // ✅ Fallback colors for initials
  const getRandomColor = (seed: string) => {
    const colors = ["#EA2934", "#4A90E2", "#7B68EE", "#E57373", "#FFD700"];
    const index = seed.charCodeAt(0) % colors.length;
    return colors[index];
  };

  // ✅ Loading or Empty states
  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="small" color="#EA2934" />
      </View>
    );
  }

  if (!attendees.length) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>No attendees yet.</Text>
      </View>
    );
  }

  return (
    <View style={styles.attendeesSection}>
      {/* Header */}
      <View style={styles.attendeesHeader}>
        <Text style={styles.sectionTitle}>People Attending</Text>
        <TouchableOpacity
          style={styles.viewAllRow}
          onPress={onViewAll || (() => console.log("View All tapped for", eventId))}
        >
          <Text style={styles.viewAll}>View All</Text>
          <MaterialIcons name="chevron-right" size={18} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Avatars List */}
      <FlatList
        horizontal
        data={attendees.slice(0, 6)} // show up to 6
        keyExtractor={(item, index) => item.id || index.toString()}
        showsHorizontalScrollIndicator={false}
        renderItem={({ item }) => {
          const initials = item.userName
            ? item.userName[0].toUpperCase()
            : "?";
          const bgColor = getRandomColor(item.userName || "U");

          return (
            <View style={styles.attendeeAvatar}>
              <View
                style={[styles.avatarPlaceholder, { backgroundColor: bgColor }]}
              >
                <Text style={styles.initials}>{initials}</Text>
              </View>
              <Text style={styles.nameText} numberOfLines={1}>
                {item.userName || "User"}
              </Text>
            </View>
          );
        }}
        ListFooterComponent={
          attendees.length > 6 ? (
            <View style={styles.moreAttendees}>
              <Text style={styles.moreText}>+{attendees.length - 6}</Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}

const AVATAR_SIZE = 55;

const styles = StyleSheet.create({
  attendeesSection: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
  },
  centered: {
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: verticalScale(16),
  },
  emptyText: {
    fontSize: moderateScale(14),
    color: "#777",
  },
  attendeesHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(16),
  },
  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: "700",
    color: "#000",
  },
  viewAllRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  viewAll: { fontSize: 14, fontWeight: "700", color: "#333" },
  attendeeAvatar: {
    marginRight: horizontalScale(12),
    justifyContent: "center",
    alignItems: "center",
  },
  avatarPlaceholder: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#fff",
  },
  initials: {
    color: "#fff",
    fontSize: moderateScale(20),
    fontWeight: "700",
  },
  nameText: {
    marginTop: verticalScale(4),
    fontSize: moderateScale(12),
    fontWeight: "500",
    color: "#333",
    textAlign: "center",
    width: horizontalScale(60),
  },
  moreAttendees: {
    height: AVATAR_SIZE,
    minWidth: AVATAR_SIZE,
    backgroundColor: "#FDEAEB",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: horizontalScale(12),
    borderRadius: AVATAR_SIZE / 2,
    marginLeft: horizontalScale(8),
  },
  moreText: {
    color: "#EA2934",
    fontSize: moderateScale(16),
    fontWeight: "600",
    textAlign: "center",
  },
});
