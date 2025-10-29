/* eslint-disable import/no-unresolved */
import React, { useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";
import GroupHeader from "@components/ui/groupHeader";
// eslint-disable-next-line import/no-unresolved
import Tabs from "@components/ui/Tabs";
import ActivityScreen from "../../group/activity";
import EventsScreen from "../../group/events";
import PeopleScreen from "../../group/people";
import { horizontalScale, verticalScale } from "@/theme/Metrics";
// eslint-disable-next-line import/no-unresolved
import PostButton from "@components/ui/PostButton";
import PostModal from "@/components/ui/PostModal"; // ✅ import your modal

export default function Group() {
  // 🧠 Get group object from params
  const params = useLocalSearchParams();
  // The params.group may come as a JSON string or individual fields depending on navigation
  let group: any = {};

  try {
    // if you passed full JSON string
    group =
      typeof params.group === "string" ? JSON.parse(params.group) : params;
  } catch (e) {
    console.log("⚠️ Could not parse group params, using fallback fields");
    group = params;
  }
  console.log("🫡 Loaded group:", group);

  const [selectedTab, setSelectedTab] = useState(0);
  const [showPostModal, setShowPostModal] = useState(false);
  const [posts, setPosts] = useState<any[]>([]);

  const tabItems = [
    { label: "Activity" },
    { label: "Events", count: 12 },
    { label: "People", count: 120 },
  ];

  const handleTabChange = (index: number) => setSelectedTab(index);

  // ✅ Handle post submission
  const handleNewPost = (data: any) => {
    const newPost = {
      id: Date.now(),
      authorName: "You",
      timeAgo: "Just now",
      text: data.body || data.title,
      images: data.images,
      likes: 0,
      comments: 0,
    };

    setPosts((prev) => [newPost, ...prev]);
    setSelectedTab(0); // auto-switch to Activity tab
  };

  return (
    <View style={styles.container}>
      {/* 🏷️ Group Header */}
      <GroupHeader
        name={group.name || "Group Name"}
        type={group.type || "Public"}
        image={
          group.image ||
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        }
      />

      {/* 📌 Tabs */}
      <Tabs
        tabs={tabItems}
        defaultIndex={selectedTab}
        onTabChange={handleTabChange}
      />

      {/* 📜 Content */}
      <ScrollView
        style={styles.scrollArea}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: verticalScale(50) }}
      >
        {selectedTab === 0 && <ActivityScreen  posts={posts} />}
        {selectedTab === 1 && <EventsScreen />}
        {selectedTab === 2 && <PeopleScreen />}
      </ScrollView>
      <View style={styles.postButtonWrapper}>
        <PostButton onPress={() => setShowPostModal(true)} />
      </View>

      {/* 🧩 Post Modal */}
      <PostModal
        visible={showPostModal}
        onClose={() => setShowPostModal(false)}
        groupName={group.name}
        onSubmit={(data) => {
          handleNewPost(data);
          setShowPostModal(false);
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollArea: {
    flex: 1,
    paddingTop: verticalScale(4),
    paddingHorizontal: horizontalScale(0),
  },
  postButtonWrapper: {
    position: "absolute", // ✅ works across platforms (use absolute instead of fixed)
    bottom: verticalScale(60), // distance from bottom of screen
    right: horizontalScale(20), // distance from right edge
    // backgroundColor: "#EA2934",    // GTA red
    // borderRadius: 12,              // rounded rectangle corners
    // paddingVertical: verticalScale(10),
    // paddingHorizontal: horizontalScale(20),
    // shadowColor: "#000",           // soft drop shadow
    // shadowOpacity: 0.25,
    // shadowRadius: 4,
    // shadowOffset: { width: 0, height: 2 },
    // elevation: 6,                  // Android shadow
    // zIndex: 999,                   // stays above everything else
  },
});
