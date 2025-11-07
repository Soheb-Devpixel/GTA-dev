import React, { useState, useMemo, useLayoutEffect, useEffect } from "react";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import { useNavigation } from "expo-router";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "@/theme/Metrics";

import HeaderNotifications from "./components/HeaderNotifications";
import TabsNotifications from "./components/TabsNotifications";
import NotificationList from "./components/NotificationList";
import { Notification } from "./components/NotificationItem";

// 🧠 Mock Data (replace later with API/Firestore)
const mockNotifications: Notification[] = [
  {
    id: "1",
    title: "Sharvil Kotian and 23 others have liked your post @GTA Sports",
    icon: "heart-outline",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    thumb: "https://picsum.photos/200/200",
    type: "likes",
    date: "2025-11-07T08:00:00",
  },
  {
    id: "2",
    title: "Progress Reported: Building Old Age Home Gachibowli",
    icon: "document-outline",
    thumb: "https://picsum.photos/201/200",
    type: "posts",
    date: "2025-11-02T12:00:00",
  },
  {
    id: "3",
    title: "You joined GTA Real Estate group",
    icon: "checkmark-circle-outline",
    type: "events",
    date: "2025-10-29T10:00:00",
  },
  {
    id: "4",
    title: "Alex commented on your post @Community Meet",
    icon: "chatbubble-outline",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    type: "comments",
    date: "2025-11-05T14:00:00",
  },
  {
    id: "5",
    title: "Donation update: ₹2,500 received for GTA School Campaign",
    icon: "cash-outline",
    type: "donations",
    date: "2025-11-03T10:00:00",
  },
   {
    id: "6",
    title: "Donation update: ₹2,500 received for GTA School Campaign",
    icon: "cash-outline",
    type: "posts",
    date: "2025-11-03T10:00:00",
  },
];

// 🕒 Helper: Group notifications by recency
function groupByDate(notifications: Notification[]) {
  const today = new Date();
  const todayList: Notification[] = [];
  const thisWeekList: Notification[] = [];
  const lastWeekList: Notification[] = [];

  notifications.forEach((notif) => {
    if (!notif.date) return;
    const itemDate = new Date(notif.date);
    const diffDays =
      (today.getTime() - itemDate.getTime()) / (1000 * 3600 * 24);

    if (diffDays < 1) todayList.push(notif);
    else if (diffDays < 7) thisWeekList.push(notif);
    else if (diffDays < 14) lastWeekList.push(notif);
  });

  return { todayList, thisWeekList, lastWeekList };
}

// 📊 Count by notification type
function countByType(notifications: Notification[]) {
  return notifications.reduce(
    (acc, curr) => {
      acc[curr.type] = (acc[curr.type] || 0) + 1;
      return acc;
    },
    {
      posts: 0,
      likes: 0,
      comments: 0,
      events: 0,
      donations: 0,
    } as Record<string, number>
  );
}

export default function NotificationsPage() {
  const navigation = useNavigation();
  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [activeTab, setActiveTab] = useState("all");
  const [loading, setLoading] = useState(true);

  // 🧠 Simulate fetching notifications
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      setNotifications(mockNotifications);
      setLoading(false);
    }, 800);
  }, []);

  // Derived data
  const totalNotifications = notifications.length;
  const counts = useMemo(() => countByType(notifications), [notifications]);
  const grouped = useMemo(() => groupByDate(notifications), [notifications]);

  // 🧩 Tabs
  const TABS = [
    { key: "all", label: "All", count: totalNotifications },
    { key: "posts", label: "Posts", count: counts.posts },
    { key: "likes", label: "Likes", count: counts.likes },
    { key: "comments", label: "Comments", count: counts.comments },
    { key: "events", label: "Events", count: counts.events },
    { key: "donations", label: "Donations", count: counts.donations },
  ];

  // Tab filter logic
  const filterByType = (data: Notification[]) =>
    activeTab === "all" ? data : data.filter((n) => n.type === activeTab);

  const filteredToday = filterByType(grouped.todayList);
  const filteredThisWeek = filterByType(grouped.thisWeekList);
  const filteredLastWeek = filterByType(grouped.lastWeekList);

  return (
    <View style={styles.container}>
      {/* Header */}
      <HeaderNotifications totalCount={totalNotifications} />

      {/* Tabs */}
      <TabsNotifications
        tabs={TABS}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <View style={styles.shadowDivider} />

      {/* List or Loader */}
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#EA2934"
          style={{ marginTop: verticalScale(50) }}
        />
      ) : (
        <NotificationList
          todayList={filteredToday}
          thisWeekList={filteredThisWeek}
          lastWeekList={filteredLastWeek}
          activeTab={activeTab}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  shadowDivider: {
    height: verticalScale(1),
    backgroundColor: "#E5E5E5",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 3,
  },
});
