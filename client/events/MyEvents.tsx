import ScrollDots from "../components/ui/ScrollDots";
import EventCard from '@/components/ui/EventCard'
import EventListItem from '@/components/ui/EventListItem'
import Headdings from '@/components/ui/headdings'
import React, { useState } from 'react'
import { Dimensions, NativeScrollEvent, NativeSyntheticEvent, ScrollView, View } from 'react-native'
import { horizontalScale, verticalScale } from "../theme/Metrics"
import ScrollableEvents from "@components/ui/ScrollableEvents";
import SectionSeparator from "@components/ui/SectionSeparator";

const { width } = Dimensions.get("window")

export default function MyEvents() {
  const [currentPage, setCurrentPage] = useState(0)

  // Carousel Events (big cards)
  // Carousel Events (big cards)
  const events = [
    { id: 1, image: require("@/assets/images/gta1.jpg"), title: "World Mega Convention 2025 ", venue: "Akshaya Convention", location: "Hyderabad", date: "27 & 28 Dec, 2025", isRegistered: false, isSaved:false, attendees: 150,time: "10:00 AM IST"},
    { id: 2, image: require("@/assets/images/gta2.jpeg"), title: "Global Innovation Summit 2026", venue: "Tech Park", location: "Bangalore", date: "27 & 28 Dec, 2025", isRegistered: false, isSaved:false, attendees: 150,time: "10:00 AM IST" },
    { id: 3, image: require("@/assets/images/gta3.jpg"), title: "Int. Visionary Forum", venue: "City Hall", location: "Delhi", date: "27 & 28 Dec, 2025", isRegistered: true, isSaved:false, attendees: 150,time: "10:00 AM IST" },
  ];


  return (
    <ScrollView>
      {/* Featured Events Carousel */}
      <ScrollableEvents
              events={events}
              headerTitle="Upcoming Events"
              headerSubtitle="Checkout the upcoming events"
            />
      {/* List Section */}

      <SectionSeparator />
      <Headdings 
        title="All Events" 
        subtitle="Based on your locations and interests" 
      />

      <View style={{ marginBottom: verticalScale(300) }}>
        {events.map((event) => (
          <EventListItem key={event.id} {...event} />
        ))}
      </View>
    </ScrollView>
  )
}
