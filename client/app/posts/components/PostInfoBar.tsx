import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../../../theme/Metrics";

interface PostInfoBarProps {
  description: string
}

export default function PostInfoBar({
  description,
}: PostInfoBarProps) {
  return (
    <View style={styles.container}>
      
      <Text style = {styles.description}>{description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: horizontalScale(16),
    marginTop: verticalScale(8),
  },
  description: {
    fontWeight: "600",           // closest to semibold; React Native doesn’t support 590
    fontSize: horizontalScale(15),
    lineHeight: 21,              // 14px × 1.5 = 21
    color: "#8E8E93",            // iOS-style neutral gray
    letterSpacing: 0,
    textAlignVertical: "center", // vertical align middle
  },

});
