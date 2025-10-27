import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import { Colors } from "@/theme/color";
import { Ionicons } from "@expo/vector-icons";

interface PublicGroupInfoProps {
  description: string;
  rules: string[];
}

const PublicGroupInfo = ({ description, rules }: PublicGroupInfoProps) => {
  return (
    <View style={styles.container}>
      {/* Description Section */}
      <View style={styles.section}>
        <Text style={styles.heading}>Description</Text>
        <Text style={styles.description}>{description}</Text>
      </View>

      {/* Rules Section */}
      <View style={styles.section}>
        <Text style={styles.heading}>Rules</Text>
        {rules.map((rule, index) => (
          <View key={index} style={styles.ruleItem}>
            <Ionicons
              name="ellipse-outline"
              size={moderateScale(12)}
              color={Colors.red500}
              style={styles.bulletIcon}
            />
            <Text style={styles.ruleText}>{rule}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export default PublicGroupInfo;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(24),
    gap: verticalScale(36),
    backgroundColor: "#FFFFFF",
  },
  section: {
    alignItems: "flex-start",
    gap: verticalScale(12),
  },
  heading: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    color: "#000",
    marginBottom: verticalScale(4),
  },
  description: {
    fontSize: moderateScale(16),
    fontWeight: "400",
    color: "#565656",
    lineHeight: verticalScale(24),
    textAlign: "justify",
  },
  ruleItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: verticalScale(8),
  },
  bulletIcon: {
    marginTop: verticalScale(4),
    marginRight: horizontalScale(8),
  },
  ruleText: {
    flex: 1,
    fontSize: moderateScale(16),
    color: "#565656",
    fontWeight: "500",
    lineHeight: verticalScale(24),
  },
});
