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
import { Image } from "expo-image";
import { useAuth } from "@/contexts/AuthContext";
import LoginPromptModal from "@/components/ui/LoginPromptModal";
import {
  saveUserEvent,
  deleteUserSavedEvent,
  getUserSavedEventIds,
} from "@services/userGroups";

import PeopleAttending from "./Components/PeopleAttending";
import Speakers from "./Components/Speakers";
import Rules from "./Components/Rules";
import Schedule from "./Components/Schedule";
import SectionSeparator from "../../components/ui/SectionSeparator";
import {
  fetchEventById,
  fetchProgramSchedule,
  fetchDailySchedule,
  fetchProgramSpeakers,
  Event,
} from "@/services/eventServices";

//
// ✅ Helper Functions
//
const toDate = (value?: any): Date | undefined => {
  if (!value) return undefined;
  if (value instanceof Date) return value;
  if (typeof value?.toDate === "function") return value.toDate();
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

//
// ✅ Main Component
//
export default function EventDetails() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();

  const [eventData, setEventData] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [isRegistered, setIsRegistered] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  const [programs, setPrograms] = useState<any[]>([]);
  const [selectedProgram, setSelectedProgram] = useState<string | null>(null);
  const [scheduleItems, setScheduleItems] = useState<any[]>([]);
  const [programDescription, setProgramDescription] = useState<string>("");
  const [speakers, setSpeakers] = useState<any[]>([]);
  const [programLoading, setProgramLoading] = useState(false);

  const statusBarHeight =
    Platform.OS === "android" ? StatusBar.currentHeight || 0 : 0;
  const topPadding = Math.max(insets.top, statusBarHeight, 24);

  //
  // ✅ Fetch event + bookmark flags
  //
  useEffect(() => {
    const loadEvent = async () => {
      try {
        if (!id) return;

        // Fetch event
        const data = await fetchEventById(id as string);
        setEventData(data);

        // Fetch user's flags (save/register) if logged in
        if (user) {
          const response = await getUserSavedEventIds(user.uid);
          const userFlags = Array.isArray(response?.events) ? response.events : [];
          const match = userFlags.find((f: any) => f.eventId === id);

          if (match) {
            setIsSaved(match.isSaved || false);
            setIsRegistered(match.isRegistered || false);
          } else {
            setIsSaved(false);
            setIsRegistered(false);
          }
        }

        // Try fetching program schedule
        try {
          const programsData = await fetchProgramSchedule(id as string);
          if (Array.isArray(programsData) && programsData.length > 0) {
            setPrograms(programsData);
            setSelectedProgram(programsData[0].id);
          } else {
            setPrograms([]);
            setSelectedProgram(null);
          }
        } catch {
          console.warn("⚠️ No program schedule found for this event.");
          setPrograms([]);
          setSelectedProgram(null);
        }
      } catch (err) {
        console.error("Error loading event:", err);
      } finally {
        setLoading(false);
      }
    };

    loadEvent();
  }, [id, user]);

  //
  // ✅ Toggle bookmark (same behavior as ScrollableEvents)
  //
  const handleToggleBookmark = async () => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    if (isRegistered) return; // ⛔ skip toggle if registered

    const userId = user.uid;
    setIsSaved((prev) => !prev); // Optimistic toggle

    try {
      if (isSaved) {
        await deleteUserSavedEvent(userId, id as string);
      } else {
        await saveUserEvent(userId, id as string);
      }
    } catch (err) {
      console.error("❌ Bookmark toggle failed:", err);
      // Rollback
      setIsSaved((prev) => !prev);
    }
  };

  //
  // ✅ Fetch program schedule + speakers
  //
  useEffect(() => {
    const loadProgramData = async () => {
      if (!id || !selectedProgram) return;
      setProgramLoading(true);

      try {
        const dailyData = await fetchDailySchedule(id as string, selectedProgram);
        setProgramDescription(dailyData?.Description || "");

        if (
          typeof dailyData?.Schedule === "string" &&
          dailyData.Schedule.trim() !== ""
        ) {
          const formatted = dailyData.Schedule.split(/\s(?=\d{1,2}:\d{2}\s?(?:AM|PM))/i)
            .map((entry: string) => {
              const parts = entry.split("|");
              const time = parts[0]?.trim() || "";
              const title = parts.slice(1).join(" ").trim() || "";
              return { time, title };
            });
          setScheduleItems(formatted);
        } else {
          setScheduleItems([]);
        }

        const speakersData = await fetchProgramSpeakers(id as string, selectedProgram);
        setSpeakers(Array.isArray(speakersData) ? speakersData : []);
      } catch (err) {
        console.error("Error loading program details:", err);
        setProgramDescription("");
        setScheduleItems([]);
        setSpeakers([]);
      } finally {
        setProgramLoading(false);
      }
    };

    loadProgramData();
  }, [id, selectedProgram]);

  //
  // ✅ Loading or Not Found
  //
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

  const rules =
    typeof eventData.rules === "string"
      ? eventData.rules.split(/\r?\n/).filter((line) => line.trim() !== "")
      : [];

  //
  // ✅ Render
  //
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
            <TouchableOpacity onPress={handleToggleBookmark} disabled={isRegistered}>
              <MaterialIcons
                name={
                  isRegistered
                    ? "check-circle"
                    : isSaved
                    ? "bookmark"
                    : "bookmark-border"
                }
                size={26}
                color={isRegistered ? "#EA2934" : "#FFD700"}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Main ScrollView */}
        <ScrollView
          contentContainerStyle={{ paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Banner */}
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
              <MaterialIcons name="calendar-today" size={30} color="#000" />
              <Text style={styles.infoBold}>
                {formatDateRange(eventData.startDate, eventData.endDate)}
              </Text>
            </View>
            <View style={styles.infoRow}>
              <MaterialIcons name="location-on" size={30} color="#000" />
              <View style={styles.addressstyle}>
                <Text style={styles.infoBold}>{eventData.city}</Text>
                <Text style={styles.infobold1}>
                  {eventData.venue || "Venue TBD"}
                </Text>
              </View>
            </View>
          </View>

          {/* Attendees */}
          <PeopleAttending eventId={id as string} />
          <SectionSeparator />

          {/* Program Tabs */}
          {programs.length > 0 ? (
            <View style={styles.tabContainer}>
              {programs.map((program, index) => (
                <TouchableOpacity
                  key={program.id}
                  style={[
                    styles.tab,
                    selectedProgram === program.id && styles.tabActive,
                  ]}
                  onPress={() => setSelectedProgram(program.id)}
                >
                  <Text
                    style={[
                      styles.tabText,
                      selectedProgram === program.id && styles.tabTextActive,
                    ]}
                  >
                    {`Day ${index + 1}`}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <Text style={styles.noDataText}>
              No program schedule available for this event.
            </Text>
          )}

          {/* Program Details */}
          {selectedProgram && (
            <>
              <Text style={styles.programTitle}>Program at a Glance</Text>

              {programLoading ? (
                <ActivityIndicator size="small" color="#EA2934" />
              ) : (
                <>
                  <Text style={styles.programDescription}>
                    {programDescription ||
                      "No description available for this program."}
                  </Text>
                  {scheduleItems.length > 0 ? (
                    <Schedule items={scheduleItems} />
                  ) : (
                    <Text style={styles.noDataText}>
                      No schedule found for this program.
                    </Text>
                  )}
                  <Speakers speakers={speakers} />
                </>
              )}
            </>
          )}

          {/* Rules */}
          {rules.length > 0 && <Rules rules={rules} />}
        </ScrollView>

        {/* Bottom Register Button */}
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

      <LoginPromptModal
        visible={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </>
  );
}




// ✅ Styles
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
  infoRow: { flexDirection: "row", marginBottom: verticalScale(12), alignItems: "center" },
  infoBold: { fontSize: moderateScale(16), fontWeight: "700", marginHorizontal : horizontalScale(14),},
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
  programTitle: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    marginBottom: verticalScale(8),
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(10),
  },
  programDescription: {
    fontSize: moderateScale(14),
    color: "#444",
    lineHeight: 20,
    paddingHorizontal: horizontalScale(16),
    marginBottom: verticalScale(16),
  },
  noDataText: {
    textAlign: "center",
    color: "#888",
    fontStyle: "italic",
    marginVertical: verticalScale(12),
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
  registerButtonText: {
    color: "#fff",
    fontSize: moderateScale(16),
    fontWeight: "700",
  },
  bannerWrapper: {
    width: "100%",
    height: "100%",
    borderRadius: moderateScale(12),
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },
  coverImage: { width: "100%", height: "100%", resizeMode: "cover" },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.15)",
  },
  addressstyle :{
    display : "flex",
    flexDirection:"column"
  },
  infobold1 :{
    fontSize: moderateScale(12),
     fontWeight: "400", 
     marginHorizontal : horizontalScale(14),
  }
});
