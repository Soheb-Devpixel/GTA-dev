import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface ScheduleItem {
  time: string;
  title: string;
}

interface Props {
  items: ScheduleItem[];
}

export default function Schedule({ items }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Schedule</Text>
      {items.map((item, index) => (
        <View key={index} style={styles.row}>
          <Text style={styles.time}>{item.time}</Text>
          <MaterialIcons name="radio-button-checked" size={14} color="#EA2934" />
          <View style={styles.dottedLine} />
          <Text style={styles.title}>{item.title}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
  },
  sectionTitle: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    marginBottom: verticalScale(16),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: verticalScale(16),
  },
  time: {
    width: 70,
    fontSize: moderateScale(13),
    fontWeight: "600",
    color: "#000",
  },
  dottedLine: {
    width: 1,
    height: "100%",
    backgroundColor: "#FFD2D6",
    marginHorizontal: horizontalScale(8),
  },
  title: {
    flex: 1,
    fontSize: moderateScale(14),
    color: "#333",
  },
});
