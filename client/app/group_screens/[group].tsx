/* eslint-disable import/no-unresolved */
import React, { useEffect, useState } from "react";
import { View, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams } from "expo-router";
import GroupHeader from "@components/ui/groupHeader";
import Tabs from "@components/ui/Tabs";
import ActivityScreen from "../../group/activity";
import EventsScreen from "../../group/events";
import PeopleScreen from "../../group/members";
import { horizontalScale, verticalScale } from "@/theme/Metrics";
import PostButton from "@components/ui/PostButton";
import PostModal from "@/components/ui/PostModal";
import Spinner from "@components/ui/spinner";
import { fetchGroupHeaderById, getFavoriteStatus } from "@/services/groupServices";
import { useAuth } from "@/contexts/AuthContext";

export default function Group() {
  const params = useLocalSearchParams();
  const groupId = params.groupId as string;
  const { user } = useAuth();

  const [group, setGroup] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState(0);
  const [showPostModal, setShowPostModal] = useState(false);
  const [posts, setPosts] = useState<any[]>([]);
  const [membersCount, setMembersCount] = useState<number>(0);
  const [eventsCount, setEventsCount] = useState<number>(0);
  const [isFav, setIsFav] = useState(false); // ✅ new state for favorite

  // 🧩 Fetch group details
  useEffect(() => {
    if (!groupId) return;
    const fetchGroup = async () => {
      try {
        setLoading(true);
        console.log("📡 Fetching group by ID:", groupId);
        const res = await fetchGroupHeaderById(groupId);
        setGroup(res);
        setMembersCount(res.membersCount || 0);
        setEventsCount(res.eventsCount || 0);
      } catch (err) {
        console.error("❌ Error fetching group:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchGroup();
  }, [groupId]);

  // 🧩 Fetch favorite status (only if logged in)
  useEffect(() => {
    const fetchFav = async () => {
      if (!user?.uid || !groupId) return;
      try {
        const res = await getFavoriteStatus(user.uid, groupId);
        if (res.success) {
          console.log("⭐ Favorite status:", res.isFavorite);
          setIsFav(res.isFavorite);
        }
      } catch (err) {
        console.error("❌ Error fetching favorite status:", err);
      }
    };
    fetchFav();
  }, [user, groupId]);

  const tabItems = [
    { label: "Activity" },
    { label: "Events", count: eventsCount },
    { label: "People", count: membersCount },
  ];

  const handleTabChange = (index: number) => setSelectedTab(index);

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
    setSelectedTab(0);
  };

  // 🌀 Show spinner while loading
  if (loading) return <Spinner fullScreen />;

  if (!group) {
    return (
      <View style={styles.container}>
        <Spinner fullScreen />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* 🏷️ Group Header */}
      <GroupHeader
        name={group.groupName || "Group Name"}
        type={group.visibility || "Public"}
        image={
          group.groupImageUrl ||
          "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
        }
        groupId={groupId}
        isFav={isFav} // ✅ actual state from backend
        showFavorite={!!user} // only show if logged in
      />

      {/* 📌 Tabs */}
      <Tabs
        tabs={tabItems}
        defaultIndex={selectedTab}
        onTabChange={handleTabChange}
      />

      {/* 📜 Scrollable Content */}
      <ScrollView
        style={styles.scrollArea}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: verticalScale(50) }}
      >
        {selectedTab === 0 && <ActivityScreen groupId={group.groupId} />}
        {selectedTab === 1 && <EventsScreen groupId={groupId} />}
        {selectedTab === 2 && <PeopleScreen groupId={groupId} />}
      </ScrollView>

      {/* 🧩 Post Modal */}
      <PostModal
        visible={showPostModal}
        onClose={() => setShowPostModal(false)}
        groupName={group.groupName}
        onSubmit={(data) => {
          handleNewPost(data);
          setShowPostModal(false);
        }}
      />

      {/* ➕ Floating Post Button */}
      <View style={styles.postButtonWrapper}>
        <PostButton onPress={() => setShowPostModal(true)} />
      </View>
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
    position: "absolute",
    bottom: verticalScale(60),
    right: horizontalScale(20),
  },
});
