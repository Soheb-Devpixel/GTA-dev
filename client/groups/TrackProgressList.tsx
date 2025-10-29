import React from "react";
import { View, Text, StyleSheet, ScrollView } from "react-native";
import GroupListItem from "@/components/ui/GroupItem";
import { verticalScale, horizontalScale, moderateScale } from "@/theme/Metrics";

type Group = {
  id: string;
  name: string;
  type: "public" | "private";
};

interface TrackProgressListProps {
  title?: string;
  description?: string;
  data: Group[];
}

export default function TrackProgressList({
  title = "Track Progress",
  description = "Updates and reports from the campaigns you support.",
  data,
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
        {data.map((item, index) => (
          <View key={item.id || index}>
            <GroupListItem
              name={item.name}
              members={0}
              events={0}
              type={item.type}
            />
            {/* Divider line between items */}
            {index !== data.length - 1 && <View style={styles.separator} />}
          </View>
        ))}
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
});
