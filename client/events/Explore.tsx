
import EventListItem from '@/components/ui/EventListItem'
import Headdings from '@/components/ui/headdings'
import React, { useState } from 'react'
import { ScrollView, TouchableOpacity, View } from 'react-native'
import {  verticalScale } from "../theme/Metrics"
import ScrollableEvents from "@components/ui/ScrollableEvents";
import SectionSeparator from "@components/ui/SectionSeparator";
import { router } from 'expo-router'
import {fetchEvents} from '../services/eventServices'

export default function Explore() {

  // Carousel Events (big cards)
  const events = [
    { id: 1, image: require("@/assets/images/gta1.jpg"), title: "World Mega Convention 2025 ", venue: "Akshaya Convention", location: "Hyderabad", date: "27 & 28 Dec, 2025", isRegistered: false, isSaved:false, attendees: 150,time: "10:00 AM IST"},
    { id: 2, image: require("@/assets/images/gta2.jpeg"), title: "Global Innovation Summit 2026", venue: "Tech Park", location: "Bangalore", date: "27 & 28 Dec, 2025", isRegistered: false, isSaved:false, attendees: 150,time: "10:00 AM IST" },
    { id: 3, image: require("@/assets/images/gta3.jpg"), title: "Int. Visionary Forum", venue: "City Hall", location: "Delhi", date: "27 & 28 Dec, 2025", isRegistered: true, isSaved:false, attendees: 150,time: "10:00 AM IST" },
  ];
 

  // List Events (small horizontal items)
  const listEvents = [
    {
      id: 101,
      title: "Design Thinking Bootcamp",
      date: "Mar 5, 2026",
      time: "10:00 AM IST",
      venue: "Innovation Hub",
      location: "Mumbai",
      attendees: 150,
      isBookmarked: true,
    },
    {
      id: 102,
      title: "Tech Leaders Meetup",
      date: "Apr 12, 2026",
      time: "02:00 PM IST",
      venue: "Startup Arena",
      location: "Pune",
      attendees: 280,
      isBookmarked: false,
    },
    {
      id: 103,
      title: "Green Energy Expo",
      date: "May 18-19, 2026",
      time: "09:30 AM IST",
      venue: "Eco Convention Center",
      location: "Chennai",
      attendees: 430,
      isBookmarked: true,
    },
    {
      id: 104,
      title: "Green Energy Expo",
      date: "May 18-19, 2026",
      time: "09:30 AM IST",
      venue: "Eco Convention Center",
      location: "Chennai",
      attendees: 430,
      isBookmarked: true,
    },
    {
      id: 105,
      title: "Green Energy Expo",
      date: "May 18-19, 2026",
      time: "09:30 AM IST",
      venue: "Eco Convention Center",
      location: "Chennai",
      attendees: 430,
      isBookmarked: true,
    },
    {
      id: 106,
      title: "Green Energy Expo",
      date: "May 18-19, 2026",
      time: "09:30 AM IST",
      venue: "Eco Convention Center",
      location: "Chennai",
      attendees: 430,
      isBookmarked: true,
    },
    {
      id: 107,
      title: "Green Energy Expo",
      date: "May 18-19, 2026",
      time: "09:30 AM IST",
      venue: "Eco Convention Center",
      location: "Chennai",
      attendees: 430,
      isBookmarked: true,
    },
  ]

  return (
    <ScrollView>
      {/* Featured Events Carousel */}
      <ScrollableEvents
        events={events}
        headerTitle="Recommended Events"
        headerSubtitle="Based on your locations and interests"
      />

    <SectionSeparator />

      {/* List Section */}
      <Headdings 
        title="All Events" 
        subtitle="Based on your locations and interests" 
      />

      <View style={{ marginBottom: verticalScale(300) }}>
        {events.map((event) => (
          <TouchableOpacity
            key={event.id}  // 👈 move key here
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
            <EventListItem {...event} />
          </TouchableOpacity>
        ))}
      </View>

      
    </ScrollView>
  )
}
