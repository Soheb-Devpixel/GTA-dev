import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import ScrollDots from "./ScrollDots";
import EventImageCard from "./EventImageCard";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../../theme/Metrics";
import { useRouter } from "expo-router";
import { Event } from "@services/eventServices";

const { width } = Dimensions.get("window");

type LocalEvent = Event & { isSaved?: boolean };

type ScrollableEventsProps = {
  events: Event[];
  visible?: boolean;
  headerTitle?: string;
  headerSubtitle?: string;
  hideFeature?: boolean;
};

export default function ScrollableEvents({
  events,
  visible = true,
  headerTitle = "Upcoming Events",
  headerSubtitle = "Check out the upcoming events",
  hideFeature = false,
}: ScrollableEventsProps) {
  const [eventData, setEventData] = useState<LocalEvent[]>(
    (events || []).map((e) => ({ ...e, isSaved: false }))
  );

  const [currentDot, setCurrentDot] = useState(0);
  const [showEvents, setShowEvents] = useState(true);
  const router = useRouter();

  if (!visible || !eventData.length) return null;

  const handleScrollEnd = (e: any) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const pageIndex = Math.round(offsetX / width);
    setCurrentDot(pageIndex);
  };

  const toggleBookmark = (id?: string) => {
    if (!id) return;
    setEventData((prev) =>
      prev.map((event) =>
        event.id === id ? { ...event, isSaved: !event.isSaved } : event
      )
    );
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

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

      {/* Scrollable Events */}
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
                  {/* ✅ Fixed: Now passing fields compatible with new EventImageCard */}
                  <EventImageCard
                    event={{
                      id: event.id ?? event.eventName,
                      eventName: event.eventName,
                      coverImageUrl: event.coverImageUrl,
                      startDate: event.startDate,
                      endDate: event.endDate,
                      venue: event.venue || "Location TBD",
                      attendeesCount: event.attendeesCount || 0,
                      isSaved: event.isSaved || false,
                      isRegistered: false,
                    }}
                    onBookmarkToggle={() => toggleBookmark(event.id)}
                  />
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>

          <ScrollDots totalDots={eventData.length} currentDot={currentDot + 1} />
        </>
      )}
    </View>
  );
}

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
