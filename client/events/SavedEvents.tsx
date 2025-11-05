import EventListItem from '@/components/ui/EventListItem'
import Headdings from '@/components/ui/headdings'
import React from 'react'
import { ScrollView, View } from 'react-native'
import { verticalScale } from '../theme/Metrics'

export default function SavedEvents() {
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
      <View>
        <Headdings title="Your Bookmarked Events" subtitle="Lorem ispsum lorem ipsum" />
      </View>

      <View style={{ marginBottom: verticalScale(300) }}>
        {events.map((event) => (
          <EventListItem key={event.id} {...event} />
        ))}
      </View>
    </ScrollView>
  )
}
