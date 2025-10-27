import React, { useState, useMemo, useLayoutEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useNavigation } from "expo-router";

type NotificationType = "posts" | "likes" | "comments" | "events" | "donations";

interface Notification {
  id: string;
  title: string;
  icon?: string;
  avatar?: string;
  thumb?: string;
  type: NotificationType;
  date?: string;
}

/* ────────────────────────────────
   Dummy Data
──────────────────────────────── */
const allNotifications: Notification[] = [
  {
    id: "1",
    title: "Sharvil Kotian and 23 others have liked your post @GTA Sports",
    icon: "heart-outline",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    thumb: "https://picsum.photos/200/200",
    type: "likes",
    date: "2025-10-24T08:00:00",
  },
  {
    id: "2",
    title: "Progress Reported: Building Old Age Home Gachibowli",
    icon: "document-outline",
    thumb: "https://picsum.photos/201/200",
    type: "posts",
    date: "2025-10-23T12:00:00",
  },
  {
    id: "3",
    title: "You joined GTA Real Estate group",
    icon: "checkmark-circle-outline",
    type: "events",
    date: "2025-10-18T10:00:00",
  },
  {
    id: "4",
    title: "Alex commented on your post @Community Meet",
    icon: "chatbubble-outline",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    type: "comments",
    date: "2025-10-24T14:00:00",
  },
  {
    id: "5",
    title: "Mary donated to your campaign",
    icon: "gift-outline",
    avatar: "https://randomuser.me/api/portraits/women/25.jpg",
    type: "donations",
  },
  {
  id: "6",
    title: "Sharvil Kotian and 23 others have liked your post @GTA Sports",
    icon: "heart-outline",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    thumb: "https://picsum.photos/200/200",
    type: "likes",
    date: "2025-10-24T08:00:00",
  },
  {
    id: "7",
    title: "Progress Reported: Building Old Age Home Gachibowli",
    icon: "document-outline",
    thumb: "https://picsum.photos/201/200",
    type: "posts",
    date: "2025-10-23T12:00:00",
  },
  {
    id: "8",
    title: "You joined GTA Real Estate group",
    icon: "checkmark-circle-outline",
    type: "events",
    date: "2025-10-18T10:00:00",
  },
  {
    id: "9",
    title: "Alex commented on your post @Community Meet",
    icon: "chatbubble-outline",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    type: "comments",
    date: "2025-10-24T14:00:00",
  },
  {
    id: "10",
    title: "Mary donated to your campaign",
    icon: "gift-outline",
    avatar: "https://randomuser.me/api/portraits/women/25.jpg",
    type: "donations",
  },
  
];

/* ────────────────────────────────
   Helper Functions
──────────────────────────────── */
function getRelativeTime(dateString?: string): string {
  if (!dateString) return "";
  const now = new Date();
  const then = new Date(dateString);
  const diffMs = now.getTime() - then.getTime();
  const diffMinutes = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return then.toLocaleDateString();
}

function categorizeNotifications(notifications: Notification[]) {
  const today = new Date();
  const todayList: Notification[] = [];
  const thisWeekList: Notification[] = [];
  const lastWeekList: Notification[] = [];

  notifications.forEach((notif) => {
    const itemDate = notif.date ? new Date(notif.date) : new Date();
    const diffDays = (today.getTime() - itemDate.getTime()) / (1000 * 3600 * 24);

    if (diffDays < 1) {
      todayList.push(notif);
    } else if (diffDays < 7) {
      thisWeekList.push(notif);
    } else if (diffDays < 14) {
      lastWeekList.push(notif);
    }
  });

  return { todayList, thisWeekList, lastWeekList };
}

function countByType(notifications: Notification[]) {
  const counts: Record<NotificationType, number> = {
    posts: 0,
    likes: 0,
    comments: 0,
    events: 0,
    donations: 0,
  };
  notifications.forEach((notif) => {
    counts[notif.type]++;
  });
  return counts;
}

/* ────────────────────────────────
   Notification Item
──────────────────────────────── */
function NotificationItem({ item }: { item: Notification }) {
  return (
    <View style={styles.itemContainer}>
      <View style={styles.left}>
        {item.avatar ? (
          <Image source={{ uri: item.avatar }} style={styles.avatar} />
        ) : (
          <Ionicons
            name={
              item.icon && item.icon.trim() !== ""
                ? (item.icon as any)
                : "notifications-outline"
            }
            size={24}
            color="#EA2934"
          />
        )}
      </View>

      <View style={styles.middle}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.time}>{getRelativeTime(item.date)}</Text>
      </View>

      {item.thumb && <Image source={{ uri: item.thumb }} style={styles.thumb} />}
    </View>
  );
}

/* ────────────────────────────────
   Main Page Component
──────────────────────────────── */
export default function NotificationsPage() {
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const [activeTab, setActiveTab] = useState<string>("all");
  const sanitizedNotifications = allNotifications.map((n) => ({
    ...n,
    date: n.date || new Date().toISOString(),
  }));

  const { todayList, thisWeekList, lastWeekList } =
    categorizeNotifications(sanitizedNotifications);

  const totalNotifications = sanitizedNotifications.length;
  const counts = useMemo(
    () => countByType(sanitizedNotifications),
    [sanitizedNotifications]
  );

  const filterNotifications = (data: Notification[]) => {
    if (activeTab === "all") return data;
    return data.filter((n) => n.type === activeTab);
  };

  const filteredToday = useMemo(
    () => filterNotifications(todayList),
    [activeTab, todayList]
  );
  const filteredThisWeek = useMemo(
    () => filterNotifications(thisWeekList),
    [activeTab, thisWeekList]
  );
  const filteredLastWeek = useMemo(
    () => filterNotifications(lastWeekList),
    [activeTab, lastWeekList]
  );

  const TABS = [
    { key: "posts", label: "Posts", count: counts.posts },
    { key: "likes", label: "Likes", count: counts.likes },
    { key: "comments", label: "Comments", count: counts.comments },
    { key: "events", label: "Events", count: counts.events },
    { key: "donations", label: "Donations", count: counts.donations },
  ];

  return (
    <View style={styles.container}>
      {/* 🟥 HEADER SECTION */}
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="chevron-back" size={24} color="#000" style={styles.backIcon}/>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          Notifications ({totalNotifications})
        </Text>
        <View style={{ width: 24 }} />
      </View>

      {/* 🟡 TABS SECTION */}
      <View style={styles.tabsContainer}>
        <Text style={styles.filterText}>Filter through your notifications</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabScrollContent}
        >
          <TouchableOpacity
            style={[styles.tab, activeTab === "all" && styles.activeTab]}
            onPress={() => setActiveTab("all")}
          >
            <Text
              style={[styles.tabText, activeTab === "all" && styles.activeText]}
            >
              All ({totalNotifications})
            </Text>
          </TouchableOpacity>

          {TABS.map((tab) => (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tab, activeTab === tab.key && styles.activeTab]}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text
                style={[styles.tabText, activeTab === tab.key && styles.activeText]}
              >
                {tab.label} ({tab.count})
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* 🟩 NOTIFICATIONS LIST SECTION */}
      <View style={styles.listContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {filteredToday.length > 0 && (
            <>
              <Text style={styles.section}>Today</Text>
              {filteredToday.map((item) => (
                <NotificationItem key={item.id} item={item} />
              ))}
            </>
          )}

          {filteredThisWeek.length > 0 && (
            <>
              <Text style={styles.section}>This Week</Text>
              {filteredThisWeek.map((item) => (
                <NotificationItem key={item.id} item={item} />
              ))}
            </>
          )}

          {filteredLastWeek.length > 0 && (
            <>
              <Text style={styles.section}>Last Week</Text>
              {filteredLastWeek.map((item) => (
                <NotificationItem key={item.id} item={item} />
              ))}
            </>
          )}

          {filteredToday.length === 0 &&
            filteredThisWeek.length === 0 &&
            filteredLastWeek.length === 0 && (
              <Text style={styles.emptyState}>No notifications yet 🎉</Text>
            )}
        </ScrollView>
      </View>
    </View>
  );
}

/* ────────────────────────────────
   Styles
──────────────────────────────── */
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  /* Header */
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 10,
  },
  headerTitle: { fontSize: 18, fontWeight: "600", paddingTop: 30 },

  /* Tabs */
  tabsContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  filterText: {
    fontSize: 14,
    color: "#555",
    marginBottom: 8,
  },
  tabScrollContent: { paddingVertical: 8 },
  tab: {
    backgroundColor: "#f2f2f2",
    borderRadius: 18,
    height: 36,
    paddingHorizontal: 14,
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  activeTab: {
    backgroundColor: "#de1919ff",
  },
  tabText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  activeText: { color: "#fff" },

  /* List */
  listContainer: {
    flex: 1,
    paddingHorizontal: 16,
  },
  section: {
    fontSize: 15,
    fontWeight: "600",
    marginVertical: 10,
    color: "#555",
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderBottomWidth: 0.8,
    borderBottomColor: "#eee",
  },
  left: { marginRight: 12 },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  middle: { flex: 1 },
  title: { fontSize: 14, color: "#000", fontWeight: "500" },
  time: { fontSize: 12, color: "#808080", marginTop: 2 },
  thumb: { width: 40, height: 40, borderRadius: 6, marginLeft: 10 },
  emptyState: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 14,
    color: "#808080",
  },
  backIcon: {
  paddingVertical: 8,             // 👈 adjust vertical padding
  paddingRight: 1,
  paddingLeft:-1,  
  paddingTop:41,              // 👈 spacing between icon and title
},
});
