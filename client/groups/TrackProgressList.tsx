import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import GroupListItem from "@/components/ui/GroupItem";
import { verticalScale, horizontalScale, moderateScale } from "@/theme/Metrics";

type Group = {
  id: string;
  name: string;
  type?: "public" | "private";
  imageUrl?: string;
  status?: string;
};

interface TrackProgressListProps {
  title?: string;
  description?: string;
  data?: Group[];
  emptyMessage?: string;
}

export default function TrackProgressList({
  title = "Track Progress",
  description = "Updates and reports from the campaigns you support.",
  data = [],
  emptyMessage = "No groups available.",
}: TrackProgressListProps) {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{description}</Text>

      {/* Scrollable List */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {data.length > 0 ? (
          data.map((item, index) => (
            <View key={item.id || index}>
              <GroupListItem
                name={item.name}
                members={0}
                events={0}
                type={item.type}
                // imageUrl={item.imageUrl}
                // status={item.status}
              />
              {/* Divider line between items */}
              {index !== data.length - 1 && <View style={styles.separator} />}
            </View>
          ))
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>{emptyMessage}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(16),
    flex: 1,
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: "#1A1A1A",
  },
  subtitle: {
    fontSize: moderateScale(13),
    color: "#757575",
    marginBottom: verticalScale(12),
  },
  scrollContent: {
    paddingBottom: verticalScale(20),
  },
  separator: {
    height: 1,
    backgroundColor: "#F2F2F2",
    marginVertical: verticalScale(4),
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(40),
  },
  emptyText: {
    color: "#999",
    fontSize: moderateScale(13),
  },
});
