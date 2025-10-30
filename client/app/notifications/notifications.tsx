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
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../../theme/Metrics";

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
];

// 🕒 Format relative time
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

// 📅 Categorize notifications
function categorizeNotifications(notifications: Notification[]) {
  const today = new Date();
  const todayList: Notification[] = [];
  const thisWeekList: Notification[] = [];
  const lastWeekList: Notification[] = [];

  notifications.forEach((notif) => {
    const itemDate = notif.date ? new Date(notif.date) : new Date();
    const diffDays = (today.getTime() - itemDate.getTime()) / (1000 * 3600 * 24);

    if (diffDays < 1) todayList.push(notif);
    else if (diffDays < 7) thisWeekList.push(notif);
    else if (diffDays < 14) lastWeekList.push(notif);
  });

  return { todayList, thisWeekList, lastWeekList };
}

// 📊 Count by type
function countByType(notifications: Notification[]) {
  const counts: Record<NotificationType, number> = {
    posts: 0,
    likes: 0,
    comments: 0,
    events: 0,
    donations: 0,
  };
  notifications.forEach((n) => (counts[n.type] += 1));
  return counts;
}

// 🔘 NotificationItem
function NotificationItem({ item }: { item: Notification }) {
  const handlePress = () => {
    if (item.type === "posts") {
      console.log("Redirecting to post:", item.id);
      router.push({
        pathname: "/posts/[id]",
        params: {
          id: item.id,
          authorName: "GTA Admin",
          text: item.title,
          thumbnail: item.thumb || "https://picsum.photos/seed/default/400/300",
          likes: 45,
          commentsCount: 10,
          timeAgo: "6d ago",
          profileImage: "https://randomuser.me/api/portraits/men/45.jpg",
        },
      });
    } else {
      console.log("Not clickable:", item.type);
    }
  };

  return (
    <TouchableOpacity
      style={[
        styles.itemContainer,
        item.type !== "posts" && { opacity: 0.9 },
      ]}
      onPress={handlePress}
      activeOpacity={item.type === "posts" ? 0.8 : 1}
    >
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
            size={moderateScale(24)}
            color="#EA2934"
          />
        )}
      </View>

      <View style={styles.middle}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.time}>{getRelativeTime(item.date)}</Text>
      </View>

      {item.thumb && <Image source={{ uri: item.thumb }} style={styles.thumb} />}
    </TouchableOpacity>
  );
}

export default function NotificationsPage() {
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({ headerShown: false });
  }, [navigation]);

  const [activeTab, setActiveTab] = useState<string>("all");
  const sanitized = allNotifications.map((n) => ({
    ...n,
    date: n.date || new Date().toISOString(),
  }));

  const { todayList, thisWeekList, lastWeekList } =
    categorizeNotifications(sanitized);

  const totalNotifications = sanitized.length;
  const counts = useMemo(() => countByType(sanitized), [sanitized]);

  const filterNotifications = (data: Notification[]) =>
    activeTab === "all" ? data : data.filter((n) => n.type === activeTab);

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
      {/* 🔙 Header */}
      <View style={styles.headerContainer}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons
            name="chevron-back"
            size={moderateScale(24)}
            color="#000"
            style={styles.backIcon}
          />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          Notifications ({totalNotifications})
        </Text>
        <View style={{ width: horizontalScale(24) }} />
      </View>

      <View style={styles.shadowDivider} />

      {/* Tabs */}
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
                style={[
                  styles.tabText,
                  activeTab === tab.key && styles.activeText,
                ]}
              >
                {tab.label} ({tab.count})
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.shadowDivider} />

      {/* List */}
      <View style={styles.listContainer}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {filteredToday.length > 0 && (
            <>
              <Text style={styles.section}>Today</Text>
              {filteredToday.map((i) => (
                <NotificationItem key={i.id} item={i} />
              ))}
            </>
          )}
          {filteredThisWeek.length > 0 && (
            <>
              <Text style={styles.section}>This Week</Text>
              {filteredThisWeek.map((i) => (
                <NotificationItem key={i.id} item={i} />
              ))}
            </>
          )}
          {filteredLastWeek.length > 0 && (
            <>
              <Text style={styles.section}>Last Week</Text>
              {filteredLastWeek.map((i) => (
                <NotificationItem key={i.id} item={i} />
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

// 🎨 Styles
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(5),
    paddingBottom: verticalScale(20),
  },
  headerTitle: {
    fontSize: moderateScale(18),
    fontWeight: "700",
    paddingTop: verticalScale(70),
    paddingRight: horizontalScale(50),
    paddingLeft: horizontalScale(65),
  },

  tabsContainer: {
    paddingHorizontal: horizontalScale(16),
    paddingBottom: verticalScale(10),
    paddingTop: verticalScale(15),
  },
  filterText: {
    fontSize: moderateScale(14),
    color: "#555",
    marginBottom: verticalScale(8),
  },
  tabScrollContent: { paddingVertical: verticalScale(8) },
  tab: {
    backgroundColor: "#f2f2f2",
    borderRadius: moderateScale(18),
    height: verticalScale(36),
    paddingHorizontal: horizontalScale(14),
    marginRight: horizontalScale(8),
    alignItems: "center",
    justifyContent: "center",
  },
  activeTab: { backgroundColor: "#EA2934" },
  tabText: {
    fontSize: moderateScale(14),
    color: "#333",
    fontWeight: "500",
  },
  activeText: { color: "#fff" },

  listContainer: { flex: 1, paddingHorizontal: horizontalScale(16) },
  section: {
    fontSize: moderateScale(15),
    fontWeight: "600",
    marginVertical: verticalScale(10),
    color: "#555",
  },
  itemContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: verticalScale(10),
    paddingHorizontal: horizontalScale(8),
    borderBottomWidth: 0.8,
    borderBottomColor: "#eee",
  },
  left: { marginRight: horizontalScale(12) },
  avatar: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
  },
  middle: { flex: 1 },
  title: { fontSize: moderateScale(14), color: "#000", fontWeight: "500" },
  time: { fontSize: moderateScale(12), color: "#808080", marginTop: verticalScale(2) },
  thumb: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(6),
    marginLeft: horizontalScale(10),
  },
  emptyState: {
    textAlign: "center",
    marginTop: verticalScale(40),
    fontSize: moderateScale(14),
    color: "#808080",
  },
  backIcon: {
    paddingVertical: verticalScale(8),
    paddingTop: verticalScale(73),
  },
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
