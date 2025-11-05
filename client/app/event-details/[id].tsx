import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Platform,
  StatusBar,
  ActivityIndicator,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import PeopleAttending from "./Components/PeopleAttending";
import Speakers from "./Components/Speakers";
import Rules from "./Components/Rules";
import Schedule from "./Components/Schedule";
import SectionSeparator from "../../components/ui/SectionSeparator";
import { fetchEventById, Event } from "@/services/eventServices";
import { Image } from "expo-image";

// ✅ Helper functions
const toDate = (value?: any): Date | undefined => {
  if (!value) return undefined;
  if (value instanceof Date) return value;
  if (typeof value?.toDate === "function") return value.toDate(); // Firestore Timestamp
  if (typeof value === "object" && "_seconds" in value)
    return new Date(value._seconds * 1000);
  if (typeof value === "string") return new Date(value);
  return undefined;
};

const formatDateRange = (startDate?: any, endDate?: any): string => {
  const start = toDate(startDate);
  const end = toDate(endDate);

  if (!start && !end) return "TBD";
  if (!end || !start)
    return start?.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }) || "TBD";

  // ✅ Same day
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

  // ✅ Same month
  if (
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth()
  ) {
    return `${start.toLocaleDateString("en-US", {
      month: "short",
    })} ${start.getDate()}–${end.getDate()}, ${start.getFullYear()}`;
  }

  // ✅ Different months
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

export default function EventDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const statusBarHeight = Platform.OS === "android" ? StatusBar.currentHeight || 0 : 0;
  const topPadding = Math.max(insets.top, statusBarHeight, 24);

  const [eventData, setEventData] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRegistered, setIsRegistered] = useState(false);
  const [selectedDay, setSelectedDay] = useState(1);

  // ✅ Fetch event by ID
  useEffect(() => {
    const loadEvent = async () => {
      try {
        if (!id) return;
        const data = await fetchEventById(id as string);
        setEventData(data);
      } catch (err) {
        console.error("Error loading event:", err);
      } finally {
        setLoading(false);
      }
    };
    loadEvent();
    console.log("Loading event with ID:", eventData?.rules);
  }, [id]);

  if (loading) {
    return (
      <View style={[styles.centered, { paddingTop: topPadding }]}>
        <ActivityIndicator size="large" color="#EA2934" />
      </View>
    );
  }

  if (!eventData) {
    return (
      <View style={[styles.centered, { paddingTop: topPadding }]}>
        <Text style={{ color: "#666" }}>Event not found.</Text>
      </View>
    );
  }

  const speakers = [
    { id: 1, name: "Speaker A", image: "" },
    { id: 2, name: "Speaker B", image: "" },
    { id: 3, name: "Speaker C", image: "" },
  ];

  const rules = [
    "Respect everyone's creative journey and provide constructive feedback.",
    "Attend at least one meetup each month to stay connected with the group.",
    "Keep our community positive and encouraging for all members.",
  ];

  const scheduleDay1 = [
    { time: "09:00 AM", title: "Guest Arrival & Registration" },
    { time: "10:00 AM", title: "Inaugural Ceremony" },
    { time: "11:30 AM", title: "Leadership Address" },
    { time: "01:00 PM", title: "Networking Lunch" },
  ];

  const scheduleDay2 = [
    { time: "09:00 AM", title: "Meet and Greet" },
    { time: "10:00 AM", title: "Panel Discussion" },
    { time: "01:00 PM", title: "Closing Ceremony" },
  ];

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        {/* Header */}
        <View style={[styles.header, { paddingTop: topPadding }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="chevron-left" size={36} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {eventData.eventName || "Event"}
          </Text>
          <View style={styles.headerActions}>
            <TouchableOpacity>
              <MaterialIcons
                name="bookmark-border"
                size={24}
                color="#FFD700"
              />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
          {/* Banner */}
          {/* ✅ Banner Section with Image Fallback */}
          <View style={styles.eventBanner}>
            {eventData.coverImageUrl ? (
              <View style={styles.bannerWrapper}>
                <View style={styles.overlay} />
                <Image
                  source={{ uri: eventData.coverImageUrl }}
                  style={styles.coverImage}
                />
              </View>
            ) : (
              <MaterialIcons name="event" size={60} color="#EA2934" />
            )}
          </View>


          {/* Details */}
          <View style={styles.detailsSection}>
            <Text style={styles.sectionTitle}>Details</Text>

            <View style={styles.infoRow}>
              <MaterialIcons name="calendar-today" size={20} color="#000" />
              <View style={styles.infoContent}>
                <Text style={styles.infoBold}>
                  {formatDateRange(eventData.startDate, eventData.endDate)}
                </Text>
              </View>
            </View>

            <View style={styles.infoRow}>
              <MaterialIcons name="location-on" size={20} color="#000" />
              <View style={styles.infoContent}>
                <Text style={styles.infoBold}>{eventData.venue || "Venue TBD"}</Text>
              </View>
            </View>
          </View>

          {/* Attendees */}
          <PeopleAttending
            eventId={id as string}
            onViewAll={() => console.log("Navigating to attendee list for", id)}
          />
          <SectionSeparator />

          {/* Tabs */}
          <View style={styles.tabContainer}>
            {[1, 2].map((day) => (
              <TouchableOpacity
                key={day}
                style={[styles.tab, selectedDay === day && styles.tabActive]}
                onPress={() => setSelectedDay(day)}
              >
                <Text style={[styles.tabText, selectedDay === day && styles.tabTextActive]}>
                  Day {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <Text style={styles.programTitle}>Program at a Glance</Text>
          <Text style={styles.programDescription}>
            {eventData.description ||
              "Discover key sessions, cultural shows, and networking events over two days."}
          </Text>

          {/* Speakers, Rules, Schedule */}
          <Speakers speakers={speakers} />
          <Rules rules={rules} />
          <Schedule items={selectedDay === 1 ? scheduleDay1 : scheduleDay2} />
        </ScrollView>

        {/* Bottom Button */}
        <View style={styles.bottomButtonContainer}>
          <TouchableOpacity
            style={styles.registerButton}
            onPress={() => setIsRegistered(!isRegistered)}
          >
            <Text style={styles.registerButtonText}>
              {isRegistered ? "Registered" : "Register Now"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: horizontalScale(16),
    paddingBottom: verticalScale(12),
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  backButton: { padding: 0 },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontWeight: "700",
    fontSize: moderateScale(20),
  },
  headerActions: { flexDirection: "row", gap: 12 },
  eventBanner: {
    height: verticalScale(180),
    backgroundColor: "#FDE9E8",
    margin: horizontalScale(16),
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  detailsSection: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
  },
  sectionTitle: {
    fontSize: moderateScale(18),
    fontWeight: "700",
    marginBottom: verticalScale(16),
  },
  infoRow: { flexDirection: "row", marginBottom: verticalScale(12) },
  infoContent: { marginLeft: 10 },
  infoBold: { fontSize: 16, fontWeight: "600" },
  infoText: { fontSize: 14, color: "#666" },
  tabContainer: {
    flexDirection: "row",
    marginHorizontal: horizontalScale(16),
    marginTop: verticalScale(16),
    marginBottom: verticalScale(12),
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 8,
    backgroundColor: "#F5F5F5",
    marginRight: 8,
  },
  tabActive: { backgroundColor: "#fff", borderColor: "#EA2934" },
  tabText: { textAlign: "center", fontWeight: "500", color: "#666" },
  tabTextActive: { color: "#EA2934", fontWeight: "700" },
  bottomButtonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  registerButton: {
    backgroundColor: "#EA2934",
    paddingVertical: verticalScale(16),
    borderRadius: moderateScale(8),
    alignItems: "center",
  },
  registerButtonText: {
    color: "#fff",
    fontSize: moderateScale(16),
    fontWeight: "700",
  },
  programTitle: {
    fontSize: moderateScale(18),
    fontWeight: "700",
    marginBottom: verticalScale(8),
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
  },
  programDescription: {
    fontSize: moderateScale(14),
    color: "#444",
    lineHeight: 20,
    paddingHorizontal: horizontalScale(16),
    marginBottom: verticalScale(16),
  },
  bannerWrapper: {
    width: "100%",
    height: "100%",
    borderRadius: moderateScale(12),
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  coverImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.15)", // subtle dark overlay for readability
  },
  
});
