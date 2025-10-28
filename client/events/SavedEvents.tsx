import EventListItem from '@/components/ui/EventListItem'
import Headdings from '@/components/ui/headdings'
import React from 'react'
import { ScrollView, View } from 'react-native'
import { verticalScale } from '../theme/Metrics'

export default function SavedEvents() {
  const events = [
    { id: 1, image: require("@/assets/images/gta1.jpg"), title: "World Mega Convention 2025 ", venue: "Akshaya Convention", location: "Hyderabad", date: "27 & 28 Dec, 2025", isRegistered: false, isSaved:false, attendees: 150,time: "10:00 AM IST"},
    { id: 2, image: require("@/assets/images/gta2.jpeg"), title: "Global Innovation Summit 2026", venue: "Tech Park", location: "Bangalore", date: "27 & 28 Dec, 2025", isRegistered: false, isSaved:false, attendees: 150,time: "10:00 AM IST" },
    { id: 4, image: "", title: "Int. Visionary Forum", venue: "City Hall", location: "Delhi", date: "27 & 28 Dec, 2025", isRegistered: true, isSaved:false, attendees: 150,time: "10:00 AM IST" },
    { id: 5, image: "", title: "Int. Visionary Forum", venue: "City Hall", location: "Delhi", date: "27 & 28 Dec, 2025", isRegistered: true, isSaved:false, attendees: 150,time: "10:00 AM IST" },
    { id: 3, image: require("@/assets/images/gta3.jpg"), title: "Int. Visionary Forum", venue: "City Hall", location: "Delhi", date: "27 & 28 Dec, 2025", isRegistered: true, isSaved:false, attendees: 150,time: "10:00 AM IST" },
    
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
