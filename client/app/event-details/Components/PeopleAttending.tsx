import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Attendee {
  id: number;
  name: string;
  color: string;
}

interface PeopleAttendingProps {
  attendees: Attendee[];
  totalAttendees: number;
  onViewAll?: () => void;
}

export default function PeopleAttending({
  attendees,
  totalAttendees,
  onViewAll,
}: PeopleAttendingProps) {
  return (
    <View style={styles.attendeesSection}>
      {/* Header */}
      <View style={styles.attendeesHeader}>
        <Text style={styles.sectionTitle}>People Attending</Text>
       <TouchableOpacity
                 style={styles.viewAllRow}
                 onPress={() => console.log("View All tapped")}
               >
                 <Text style={styles.viewAll}>View All</Text>
                 <MaterialIcons name="chevron-right" size={18} color="#333" />
               </TouchableOpacity>
      </View>

      {/* Avatars List */}
      <View style={styles.attendeesList}>
        <FlatList
          horizontal
          data={attendees}
          keyExtractor={(item) => item.id.toString()}
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.attendeeAvatar}>
              <View style={[styles.avatarPlaceholder, { backgroundColor: item.color }]}>
                <MaterialIcons name="person" size={26} color="#fff" />
              </View>
            </View>
          )}
          ListFooterComponent={
            totalAttendees > attendees.length ? (
              <View style={styles.moreAttendees}>
                <Text style={styles.moreText}>+{totalAttendees - attendees.length}</Text>
              </View>
            ) : null
          }
        />
      </View>
    </View>
  );
}

const AVATAR_SIZE = 55;

const styles = StyleSheet.create({
  attendeesSection: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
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
  viewAllRow: { flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 8 },
  viewAll: { fontSize: 14, fontWeight: "700", color: "#333" },
  attendeesList: {
    flexDirection: "row",
    alignItems: "center",
  },
  attendeeAvatar: {
    marginRight: horizontalScale(-8),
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
