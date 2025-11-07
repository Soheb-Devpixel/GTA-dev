import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import NotificationItem, { Notification } from "./NotificationItem";
import { verticalScale, moderateScale } from "@/theme/Metrics";

interface Props {
  todayList: Notification[];
  thisWeekList: Notification[];
  lastWeekList: Notification[];
  activeTab: string;
}

export default function NotificationList({
  todayList,
  thisWeekList,
  lastWeekList,
  activeTab,
}: Props) {
  const isEmpty =
    todayList.length === 0 &&
    thisWeekList.length === 0 &&
    lastWeekList.length === 0;

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      style={styles.listContainer}
    >
      {todayList.length > 0 && (
        <>
          <Text style={styles.section}>Today</Text>
          {todayList.map((item) => (
            <NotificationItem key={item.id} item={item} />
          ))}
        </>
      )}

      {thisWeekList.length > 0 && (
        <>
          <Text style={styles.section}>This Week</Text>
          {thisWeekList.map((item) => (
            <NotificationItem key={item.id} item={item} />
          ))}
        </>
      )}

      {lastWeekList.length > 0 && (
        <>
          <Text style={styles.section}>Last Week</Text>
          {lastWeekList.map((item) => (
            <NotificationItem key={item.id} item={item} />
          ))}
        </>
      )}

      {isEmpty && (
        <Text style={styles.emptyState}>
          No notifications yet 🎉
        </Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  listContainer: {
    flex: 1,
    paddingHorizontal: 16,
    marginTop: verticalScale(5),
  },
  section: {
    fontSize: moderateScale(15),
    fontWeight: "600",
    marginVertical: verticalScale(10),
    color: "#555",
  },
  emptyState: {
    textAlign: "center",
    marginTop: verticalScale(40),
    fontSize: moderateScale(14),
    color: "#808080",
  },
});
