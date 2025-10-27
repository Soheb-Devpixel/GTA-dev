import { useLocalSearchParams, useRouter, Stack } from "expo-router";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Platform, StatusBar } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useState } from "react";

import PeopleAttending from "./Components/PeopleAttending";
import Speakers from "./Components/Speakers";
import Rules from "./Components/Rules";
import Schedule from "./Components/Schedule";
import SectionSeparator from "../../components/ui/SectionSeparator";

export default function EventDetails() {
  const { event } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const statusBarHeight = Platform.OS === "android" ? StatusBar.currentHeight || 0 : 0;
  const topPadding = Math.max(insets.top, statusBarHeight, 24);

  // ✅ Parse event object passed from previous screen
  let eventData;
  try {
    eventData = event ? JSON.parse(event as string) : {};
  } catch (err) {
    console.error("Error parsing event:", err);
    eventData = {};
  }

  const [selectedDay, setSelectedDay] = useState(1);
  const [isRegistered, setIsRegistered] = useState(false);

  // ✅ If no attendees are passed, fallback to sample
  const attendees = eventData.attendees?.length
    ? eventData.attendees
    : [
        { id: 1, name: "A", color: "#FFD700" },
        { id: 2, name: "B", color: "#4A90E2" },
        { id: 3, name: "C", color: "#7B68EE" },
        { id: 4, name: "D", color: "#E57373" },
      ];

  // ✅ If no speakers are passed, fallback
  const speakers = eventData.speakers?.length
    ? eventData.speakers
    : [
        { id: 1, name: "Speaker A", image: "" },
        { id: 2, name: "Speaker B", image: "" },
        { id: 3, name: "Speaker C", image: "" },
        { id: 4, name: "Speaker D", image: "" },
      ];

  const rules = [
    "Respect everyone's creative journey and provide constructive feedback.",
    "Share your work regularly to inspire others and foster collaboration.",
    "Attend at least one meetup each month to stay connected with the group.",
    "Challenge yourself by trying new photography styles and techniques.",
    "Keep our community positive and encouraging for all members!",
  ];

  const scheduleDay1 = [
    { time: "09:00 AM", title: "Guest Arrival & Registration" },
    { time: "10:00 AM", title: "Inaugural Ceremony & Lamp Lighting" },
    { time: "11:30 AM", title: "Keynote Sessions & Telangana Leadership Address" },
    { time: "01:00 PM", title: "Networking Lunch" },
  ];

  const scheduleDay2 = [
    { time: "09:00 AM", title: "Meet and Greet" },
    { time: "10:00 AM", title: "Inaugural Ceremony and Lamp Lighting" },
    { time: "11:30 AM", title: "Leadership Address" },
  ];

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.container}>
        {/* Fixed Header */}
        <View style={[styles.header, { paddingTop: topPadding }]}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <MaterialIcons name="arrow-back" size={24} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle} numberOfLines={1}>
            {eventData.title || "Event"}
          </Text>
          <View style={styles.headerActions}>
            <TouchableOpacity>
              <MaterialIcons
                name={eventData.isSaved ? "bookmark" : "bookmark-border"}
                size={24}
                color="#FFD700"
              />
            </TouchableOpacity>
            <TouchableOpacity>
              <MaterialIcons name="ios-share" size={24} color="#000" />
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView contentContainerStyle={{ paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
          {/* Banner */}
          <View style={styles.eventBanner}>
            <MaterialIcons name="public" size={64} color="#EA2934" />
          </View>

          {/* Details */}
          <View style={styles.detailsSection}>
            <Text style={styles.sectionTitle}>Details</Text>
            <View style={styles.infoRow}>
              <MaterialIcons name="calendar-today" size={20} color="#000" />
              <View style={styles.infoContent}>
                <Text style={styles.infoBold}>{eventData.date || "TBD"}</Text>
                <Text style={styles.infoText}>09:00 AM to 11:00 PM IST</Text>
              </View>
            </View>
            <View style={styles.infoRow}>
              <MaterialIcons name="location-on" size={20} color="#000" />
              <View style={styles.infoContent}>
                <Text style={styles.infoBold}>{eventData.venue || "Venue"},</Text>
                <Text style={styles.infoText}>{eventData.location || "Location"}</Text>
              </View>
            </View>
          </View>

          {/* Attendees */}
          <PeopleAttending attendees={attendees} totalAttendees={eventData.totalAttendees || 117} />
          <SectionSeparator />

          {/* Tabs */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[styles.tab, selectedDay === 1 && styles.tabActive]}
              onPress={() => setSelectedDay(1)}
            >
              <Text style={[styles.tabText, selectedDay === 1 && styles.tabTextActive]}>Day 1</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.tab, selectedDay === 2 && styles.tabActive]}
              onPress={() => setSelectedDay(2)}
            >
              <Text style={[styles.tabText, selectedDay === 2 && styles.tabTextActive]}>Day 2</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.programTitle}>Program at a Glance</Text>
          <Text style={styles.programDescription}>
            {eventData.description ||
              "Explore the full-day schedule of the event. From keynote sessions and summits to cultural shows, musical nights, and gala dinners, discover two days of celebration, networking, and unity."}
          </Text>

          {/* Speakers */}
          <Speakers speakers={speakers} />
          <Rules rules={rules} />

          {/* Schedule */}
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
  backButton: { padding: 4 },
  headerTitle: { flex: 1, textAlign: "center", fontWeight: "700", fontSize: moderateScale(18) },
  headerActions: { flexDirection: "row", gap: 12 },
  eventBanner: {
    height: verticalScale(180),
    backgroundColor: "#FDE9E8",
    margin: horizontalScale(16),
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  detailsSection: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
  },
  sectionTitle: { fontSize: moderateScale(18), fontWeight: "700", marginBottom: verticalScale(16) },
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
  tabActive: {
    backgroundColor: "#fff",
    borderColor: "#EA2934",
  },
  tabText: {
    textAlign: "center",
    fontWeight: "500",
    color: "#666",
  },
  tabTextActive: {
    color: "#EA2934",
    fontWeight: "700",
  },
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
  registerButtonText: { color: "#fff", fontSize: moderateScale(16), fontWeight: "700" },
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
});
