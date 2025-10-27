import React from "react";
import { View, StyleSheet } from "react-native";
import { verticalScale } from "@/theme/Metrics";

export default function SectionSeparator() {
  return (
    <View style={styles.sectionBandOuter}>
      <View style={styles.sectionBandInner} />
    </View>
  );
}

const styles = StyleSheet.create({
  sectionBandOuter: {
    marginTop: verticalScale(8),
    marginBottom: verticalScale(8),
  },
  sectionBandInner: {
    height: verticalScale(8),
    backgroundColor: "#F3F3F4",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: "#E5E5EA",
    width: "100%",
  },
});
