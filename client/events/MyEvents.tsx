import ScrollDots from "../components/ui/ScrollDots";
import EventCard from '@/components/ui/EventCard'
import EventListItem from '@/components/ui/EventListItem'
import Headdings from '@/components/ui/headdings'
import React, { useState } from 'react'
import { Dimensions, NativeScrollEvent, NativeSyntheticEvent, ScrollView, View } from 'react-native'
import { horizontalScale, verticalScale } from "../theme/Metrics"
import ScrollableEvents from "@components/ui/ScrollableEvents";
import SectionSeparator from "@components/ui/SectionSeparator";


export default function MyEvents() {

  const events = [
    {
      id: "1",
      eventName: "World Mega Convention 2025",
      coverImageUrl: require("@/assets/images/gta1.jpg"),
      venue: "Akshaya Convention",
      location: "Hyderabad",
      startDate: "2025-12-27",
      attendeesCount: 150,
      isSaved: false,
    },
    {
      id: "2",
      eventName: "Global Innovation Summit 2026",
      coverImageUrl: require("@/assets/images/gta2.jpeg"),
      venue: "Tech Park",
      location: "Bangalore",
      startDate: "2025-12-28",
      attendeesCount: 200,
      isSaved: false,
    },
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
