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
import Headdings from "./headdings";
import { useRouter } from "expo-router";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../../theme/Metrics";

const { width } = Dimensions.get("window");

type EventType = {
  id: number;
  image: any;
  title: string;
  venue: string;
  location: string;
  date: string;
  isRegistered: boolean;
  isSaved: boolean;
  attendees: number;
};

type UpcomingEventsProps = {
  events: EventType[];
  visible?: boolean;
  hideFeature?: boolean; // 👈 optional toggle
};

export default function UpcomingEvents({
  events,
  visible = true,
  hideFeature = false,
}: UpcomingEventsProps) {
  const [currentDot, setCurrentDot] = useState(0);
  const [eventData, setEventData] = useState(events);
  const [showFeatured, setShowFeatured] = useState(true);
  const router = useRouter();

  if (!visible || !eventData.length) return null;

  const handleScrollEnd = (e: any) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const pageIndex = Math.round(offsetX / width);
    setCurrentDot(pageIndex);
  };

  const toggleBookmark = (id: number) => {
    setEventData((prev) =>
      prev.map((event) =>
        event.id === id
          ? { ...event, isSaved: !event.isSaved }
          : event
      )
    );
  };

  return (
    <View>
      {/* Header */}
      

      {/* 🔁 Optional Featured Campaign Row */}
      {hideFeature && (
        <View style={styles.featureHeadingRow}>
          <Headdings
        title="Upcoming Events"
        subtitle="Check out the upcoming events"
      />
          <TouchableOpacity
            onPress={() => setShowFeatured((v) => !v)}
            style={styles.eyeButton}
            activeOpacity={0.7}
          >
            <Text style={styles.eyeLabel}>
              {showFeatured ? "Hide" : "Show"}
            </Text>
            <MaterialCommunityIcons
              name={showFeatured ? "eye-off" : "eye"}
              size={moderateScale(20)}
              color="#434343"
            />
          </TouchableOpacity>
        </View>
      )}

      {/* Scrollable Events */}
      {(!hideFeature || showFeatured) && (
        <>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            style={{ padding: 0, margin: 0, maxHeight: verticalScale(309) }}
            onMomentumScrollEnd={handleScrollEnd}
          >
            {eventData.map((event) => (
              <View
                key={event.id}
                style={{
                  width,
                  paddingHorizontal: horizontalScale(12),
                  paddingTop: verticalScale(12),
                  paddingBottom: verticalScale(8),
                }}
              >
                <TouchableOpacity
                  activeOpacity={0.85}
                  onPress={() =>
                    router.push({
                      pathname: "/event-details/[id]",
                      params: {
                        id: event.id,
                        event: JSON.stringify(event),
                      },
                    })
                  }
                >
                  <EventImageCard
                    event={event}
                    onBookmarkToggle={toggleBookmark}
                  />
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>

          {/* Dots */}
          <ScrollDots
            totalDots={eventData.length}
            currentDot={currentDot + 1}
          />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  featureHeadingRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(6),
  },
  featureHeading: {
    fontSize: moderateScale(15),
    fontWeight: "700",
    color: "#434343",
  },
  eyeButton: {
    flexDirection: "row",
    alignItems: "center",
  },
  eyeLabel: {
    fontSize: moderateScale(14),
    color: "#434343",
    marginRight: horizontalScale(4),
  },
});
