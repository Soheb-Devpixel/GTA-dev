import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { horizontalScale, moderateScale, verticalScale } from "../theme/Metrics";
import UpcomingEvents from "../components/ui/UpcomingEvents";
import FavouriteGroups from "./FavouriteGroups";
import TrendingPosts from "./TrendingPosts";
import OngoingInitiatives from "./OngoingInitiatives";
import SectionSeparator from "../components/ui/SectionSeparator";
import Header from "@components/ui/Header";
import ScrollableEvents from "@components/ui/ScrollableEvents";



export default function Index() {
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


const trendingPosts = [
  {
    id: 1,
    authorName: "Abhi Kankanala",
    timeAgo: "2d ago",
    text: "Volleyball is rising, and so are we. Let’s fly!",
    thumbnail: Image.resolveAssetSource(require("@/assets/images/gta3.jpg")).uri,
    images: [
      Image.resolveAssetSource(require("@/assets/images/gta3.jpg")).uri,
      Image.resolveAssetSource(require("@/assets/images/gta1.jpg")).uri,
      Image.resolveAssetSource(require("@/assets/images/gta4.jpg")).uri,
    ],
    likes: 12,
    comments: 4,
  },
  {
    id: 2,
    authorName: "Sharvil Kotian",
    timeAgo: "6d ago",
    text: "First time trying volleyball…",
    thumbnail: Image.resolveAssetSource(require("@/assets/images/gta1.jpg")).uri,
    images: [
      Image.resolveAssetSource(require("@/assets/images/gta1.jpg")).uri,
      //Image.resolveAssetSource(require("@/assets/images/gta2.jpeg")).uri,
    ],
    likes: 2,
    comments: 1,
  },
  {
    id: 3,
    authorName: "Naresh Daravath",
    timeAgo: "1d ago",
    text: "Energy. Teamwork. Game on!",
    thumbnail: Image.resolveAssetSource(require("@/assets/images/gta4.jpg")).uri,
    images: [
      Image.resolveAssetSource(require("@/assets/images/gta4.jpg")).uri,
      Image.resolveAssetSource(require("@/assets/images/gta3.jpg")).uri,
    ],
    likes: 5,
    comments: 3,
  },
];

 const initiatives = [
   {
     id: 1,
     title: "Building Old Age Home",
     raised: 250000,
     target: 500000,
     percentage: 50,
     daysLeft: 12,
     bookmarked: true,
     image: require("@/assets/images/gta1.jpg"),
   },
   {
     id: 2,
     title: "Building Old Age Home",
     raised: 250000,
     target: 500000,
     percentage: 50,
     daysLeft: 12,
     bookmarked: false,
   },
 ];


 return (
   <ScrollView style={styles.container} stickyHeaderIndices={[0]} >


     <Header />


     <ScrollableEvents
             events={events}
             headerTitle="Upcoming Events"
             headerSubtitle="Checkout the upcoming events"
           />


     <SectionSeparator />


     {/* Favourite Groups */}
     <FavouriteGroups />


     <SectionSeparator />


<TrendingPosts
  posts={trendingPosts}
  onPressViewAll={() => console.log("View All Trending tapped")}
/>








     <SectionSeparator />


     <OngoingInitiatives
       initiatives={initiatives}
       onPressViewAll={() => console.log("View All Initiatives")}
       onPressItem={(i) => console.log("Tapped:", i)}
     />


   </ScrollView>
 );
}


const styles = StyleSheet.create({
 container: {
   flex: 1,
   backgroundColor: "white",
 },


 title: {
   fontSize: moderateScale(18),
   fontWeight: "800",
   color: "#434343",
   paddingLeft: horizontalScale(16),
   paddingTop: verticalScale(16),
   lineHeight: moderateScale(22),
   letterSpacing: 0.2,
   textAlign: "left",
   textTransform: "none",
 },
 subtitle: {
   fontSize: moderateScale(14),
   color: "#8E8E8E",
   paddingLeft: horizontalScale(16),
   paddingTop: verticalScale(4),
   lineHeight: moderateScale(18),
   letterSpacing: 0.2,
   textAlign: "left",
 },


 groupCard: {
   width: horizontalScale(120),
   marginHorizontal: horizontalScale(8),
   alignItems: "center",
 },
 groupImage: {
   width: moderateScale(80),
   height: moderateScale(80),
   borderRadius: moderateScale(16),
 },
 groupName: {
   fontSize: moderateScale(14),
   fontWeight: "600",
   color: "#000",
   textAlign: "center",
 },
 groupMembers: {
   fontSize: moderateScale(12),
   color: "#666",
   textAlign: "center",
 },
});





