import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
} from "react-native";
import ScrollDots from "./ScrollDots";
import EventImageCard from "./EventImageCard";
import {
  horizontalScale,
  moderateScale,
  verticalScale,
} from "../../theme/Metrics";
import { useRouter } from "expo-router";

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

type ScrollableEventsProps = {
  events: EventType[];
  visible?: boolean;
  headerTitle?: string;
  headerSubtitle?: string;
};

export default function ScrollableEvents({
  events,
  visible = true,
  headerTitle = "Upcoming Events",
  headerSubtitle = "Checkout the upcoming events",
}: ScrollableEventsProps) {
  const [currentDot, setCurrentDot] = useState(0);
  const [eventData, setEventData] = useState(events);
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
        event.id === id ? { ...event, isSaved: !event.isSaved } : event
      )
    );
  };

  return (
    <View>
      {/* Header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.title}>{headerTitle}</Text>
        <Text style={styles.subtitle}>{headerSubtitle}</Text>
      </View>

      {/* Scrollable Events */}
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

      <ScrollDots totalDots={eventData.length} currentDot={currentDot + 1} />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionHeader: {
    paddingLeft: horizontalScale(16),
    paddingTop: verticalScale(16),
    paddingBottom: verticalScale(4),
  },
  title: {
    fontSize: moderateScale(18),
    fontWeight: "800",
    color: "#434343",
    lineHeight: moderateScale(22),
    letterSpacing: 0.2,
    textAlign: "left",
  },
  subtitle: {
    fontSize: moderateScale(14),
    color: "#8E8E8E",
    paddingTop: verticalScale(4),
    lineHeight: moderateScale(18),
    letterSpacing: 0.2,
    textAlign: "left",
  },
});
