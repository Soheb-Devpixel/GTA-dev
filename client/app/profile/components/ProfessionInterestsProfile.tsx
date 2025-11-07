import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Props {
  profession: string;
  interests: string[];
}

export default function ProfessionInterestsProfile({ profession, interests }: Props) {
  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>Profession & Interests</Text>

      <View style={styles.infoBlock}>
        <Text style={styles.label}>Profession</Text>
        <Text style={styles.value}>{profession}</Text>
      </View>

      <View style={styles.interestsBlock}>
        <Text style={styles.label}>Interests</Text>
        {interests.length > 0 ? (
          <View style={styles.tagsRow}>
            {interests.map((tag, i) => (
              <Text key={i} style={styles.tag}>
                {tag}
              </Text>
            ))}
          </View>
        ) : (
          <Text style={styles.noInterest}>No interests added</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    backgroundColor: "#fff",
    marginTop: verticalScale(6),
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#EAEAEA",
  },
  sectionTitle: {
    fontSize: moderateScale(15),
    fontWeight: "700",
    color: "#000",
    marginBottom: verticalScale(10),
  },
  infoBlock: {
    marginBottom: verticalScale(8),
  },
  label: {
    fontSize: moderateScale(13),
    fontWeight: "600",
    color: "#777",
    marginBottom: verticalScale(3),
  },
  value: {
    fontSize: moderateScale(14),
    color: "#000",
    fontWeight: "500",
  },
  interestsBlock: {
    marginTop: verticalScale(8),
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: horizontalScale(8),
    marginTop: verticalScale(8),
  },
  tag: {
    backgroundColor: "#FFEBEE",
    color: "#E53935",
    paddingHorizontal: horizontalScale(12),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(12),
    fontSize: moderateScale(13),
    fontWeight: "500",
  },
  noInterest: {
    fontSize: moderateScale(13),
    color: "#888",
    marginTop: verticalScale(4),
    fontStyle: "italic",
  },
});
