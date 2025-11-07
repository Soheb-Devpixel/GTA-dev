import React, { useEffect, useState, useCallback } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native"; // ✅ to re-run on focus
import ScrollDots from "./ScrollDots";
import EventImageCard, { Event as BaseEvent } from "./EventImageCard";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../../theme/Metrics";
import { useRouter } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";
import LoginPromptModal from "@/components/ui/LoginPromptModal";
import {
  saveUserEvent,
  deleteUserSavedEvent,
  getUserSavedEventIds,
} from "@services/userGroups";

const { width } = Dimensions.get("window");

export interface Event extends BaseEvent {
  isSaved?: boolean;
  isRegistered?: boolean;
}

interface ScrollableEventsProps {
  events: Event[];
  visible?: boolean;
  headerTitle?: string;
  headerSubtitle?: string;
  hideFeature?: boolean;
}

export default function ScrollableEvents({
  events,
  visible = true,
  headerTitle = "Upcoming Events",
  headerSubtitle = "Check out the upcoming events",
  hideFeature = false,
}: ScrollableEventsProps) {
  const router = useRouter();
  const { user } = useAuth();

  const [eventData, setEventData] = useState<Event[]>([]);
  const [currentDot, setCurrentDot] = useState(0);
  const [showEvents, setShowEvents] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);


  // ✅ Step 1: Initialize from props
  useEffect(() => {
    setEventData(
      (events || []).map((e) => ({
        ...e,
        isSaved: e.isSaved ?? false,
        isRegistered: e.isRegistered ?? false,
      }))
    );
  }, [events]);

  // ✅ Step 2: Fetch and merge event flags (save + register)
  const fetchUserEventFlags = useCallback(async () => {
    if (!user || eventData.length === 0) return;

    try {
      const userId = user.uid;
      const response = await getUserSavedEventIds(userId);
      console.log("✅ Event flags response:", response);

      const userFlags = Array.isArray(response?.events) ? response.events : [];

      if (userFlags.length > 0) {
        setEventData((prev) =>
          prev.map((event) => {
            const flag = userFlags.find((f: any) => f.eventId === event.id);
            return {
              ...event,
              isSaved: flag?.isSaved || false,
              isRegistered: flag?.isRegistered || false, // Registered takes priority
            };
          })
        );
      } else {
        setEventData((prev) =>
          prev.map((event) => ({
            ...event,
            isSaved: false,
            isRegistered: false,
          }))
        );
      }
    } catch (err) {
      console.warn("⚠️ Failed to fetch user event flags:", err);
    }
  }, [user, eventData.length]);

  // ✅ Trigger this every time screen gains focus
  useFocusEffect(
    useCallback(() => {
      fetchUserEventFlags();
    }, [fetchUserEventFlags])
  );

  // ✅ Scroll handler
  const handleScrollEnd = (e: any) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    setCurrentDot(Math.round(offsetX / width));
  };

  // ✅ Toggle Save (only affects non-registered events)
  const toggleBookmark = async (id?: string) => {
    if (!id) return;
    if (!user) {
      setShowLoginModal(true);
      return;
    }

    const userId = user.uid;
    const targetEvent = eventData.find((e) => e.id === id);
    if (targetEvent?.isRegistered) return; // ⛔ skip toggle for registered events

    // Optimistic UI update
    setEventData((prev) =>
      prev.map((event) =>
        event.id === id ? { ...event, isSaved: !event.isSaved } : event
      )
    );

    try {
      if (targetEvent?.isSaved) {
        await deleteUserSavedEvent(userId, id);
      } else {
        await saveUserEvent(userId, id);
      }

      // ✅ Refresh after server update
      await fetchUserEventFlags();
    } catch (err) {
      console.error("❌ Error toggling bookmark:", err);

      // Rollback if failed
      setEventData((prev) =>
        prev.map((event) =>
          event.id === id ? { ...event, isSaved: !event.isSaved } : event
        )
      );
    }
  };

  if (!visible || eventData.length === 0) return null;

  return (
    <View>
      {/* Header */}
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.title}>{headerTitle}</Text>
          <Text style={styles.subtitle}>{headerSubtitle}</Text>
        </View>

        {hideFeature && (
          <TouchableOpacity
            onPress={() => setShowEvents((prev) => !prev)}
            style={styles.eyeButton}
            activeOpacity={0.7}
          >
            <Text style={styles.eyeLabel}>{showEvents ? "Hide" : "Show"}</Text>
            <MaterialCommunityIcons
              name={showEvents ? "eye-off" : "eye"}
              size={moderateScale(20)}
              color="#434343"
            />
          </TouchableOpacity>
        )}
      </View>

      {/* Scrollable Cards */}
      {(!hideFeature || showEvents) && (
        <>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            style={{ maxHeight: verticalScale(310) }}
            onMomentumScrollEnd={handleScrollEnd}
          >
            {eventData.map((event) => (
              <View
                key={event.id || event.eventName}
                style={{
                  width,
                  paddingHorizontal: horizontalScale(12),
                  paddingTop: verticalScale(12),
                  paddingBottom: verticalScale(8),
                }}
              >
                <TouchableOpacity
                  onPress={() =>
                    router.push({
                      pathname: "/event-details/[id]",
                      params: { id: event.id ?? "" },
                    })
                  }
                >
                  <EventImageCard
                    event={event}
                    onBookmarkToggle={() => toggleBookmark(event.id)}
                  />
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
          <ScrollDots totalDots={eventData.length} currentDot={currentDot + 1} />
        </>
      )}

      <LoginPromptModal
        visible={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
    </View>
  );
}

//
// 🎨 Styles
//
const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(12),
    paddingBottom: verticalScale(4),
  },
  title: {
    fontSize: moderateScale(17),
    fontWeight: "700",
    color: "#434343",
  },
  subtitle: {
    fontSize: moderateScale(13),
    color: "#8E8E93",
    marginTop: verticalScale(2),
  },
  eyeButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  eyeLabel: {
    fontSize: moderateScale(14),
    color: "#434343",
    marginRight: horizontalScale(4),
    fontWeight: "500",
  },
});
