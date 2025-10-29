import React from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { horizontalScale, moderateScale, verticalScale } from "../theme/Metrics";
import UpcomingEvents from "../components/ui/UpcomingEvents";
import FavouriteGroups from "./FavouriteGroups";
import TrendingPosts from "./TrendingPosts";
import OngoingInitiatives from "./OngoingInitiatives";
import SectionSeparator from "../components/ui/SectionSeparator";
import Header from "@components/ui/Header";
import { router } from "expo-router";


export default function Index() {
 const events = [
   { id: 1, image: require("@/assets/images/gta1.jpg"), title: "World Mega Convention 2025 ", venue: "Akshaya Convention", location: "Hyderabad", date: "27 & 28 Dec, 2025", isRegistered: false, isSaved:false, attendees: 150 },
   { id: 2, image: require("@/assets/images/gta2.jpeg"), title: "Global Innovation Summit 2026", venue: "Tech Park", location: "Bangalore", date: "27 & 28 Dec, 2025", isRegistered: false, isSaved:false, attendees: 150 },
   { id: 3, image: require("@/assets/images/gta3.jpg"), title: "Int. Visionary Forum", venue: "City Hall", location: "Delhi", date: "27 & 28 Dec, 2025", isRegistered: true, isSaved:false, attendees: 150 },
   { id: 4, image: require("@/assets/images/gta4.jpg"), title: "Universal Progress Expo", venue: "Expo Center", location: "Mumbai", date: "27 & 28 Dec, 2025", isRegistered: false, isSaved:false, attendees: 150 },
 ];






 const trendingPosts = [
   {
     id: 1,
     authorName: "Abhi Kankanala",
     timeAgo: "2d ago",
     text: "Volleyball is rising, and so are we. Let’s fly!",
     thumbnail: require("@/assets/images/gta3.jpg"),
     likes: 12,
     comments: 4,
   },
   {
     id: 2,
     authorName: "Sharvil Kotian",
     timeAgo: "6d ago",
     text:
       "First time trying volleyball, & I’m hooked. Joined the event for the first time!",
     likes: 2,
     comments: 1,
   },
   {
     id: 3,
     authorName: "Naresh Daravath",
     timeAgo: "1d ago",
     text:
       "First time trying volleyball, & I’m hooked. Joined the event for the first time!",


     likes: 2,
     comments: 1,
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


     <UpcomingEvents events={events} visible={true} />


     <SectionSeparator />


     {/* Favourite Groups */}
     <FavouriteGroups />


     <SectionSeparator />


<TrendingPosts
 posts={trendingPosts}
 onPressViewAll={() => console.log("View All Trending tapped")}
 onPressPost={(post) => {
 router.push({
   pathname: "/posts/[id]",
   params: {
     id: String(post.id),
     authorName: post.authorName,
     timeAgo: post.timeAgo,
     text: post.text,
     thumbnail: post.thumbnail
       ? (typeof post.thumbnail === "number"
           ? Image.resolveAssetSource(post.thumbnail).uri
           : post.thumbnail)
       : "",
    images: post.thumbnail
 ? JSON.stringify([
     typeof post.thumbnail === "number"
       ? Image.resolveAssetSource(post.thumbnail).uri
       : post.thumbnail,
   ])
 : "[]",


     likes: String(post.likes ?? 0),
     commentsCount: String(post.comments ?? 0),


    
profileImage: post.profileImage
 ? (typeof post.profileImage === "number"
     ? Image.resolveAssetSource(post.profileImage).uri
     : post.profileImage)
 : "",


   },
 });
}}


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





