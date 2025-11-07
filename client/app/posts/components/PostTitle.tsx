import React from "react";
import { View, Text, StyleSheet } from "react-native";
//import { horizontalScale, verticalScale, moderateScale } from "../../theme/Metrics";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../../../theme/Metrics";


interface PostTitleProps {
  text: string;
}

export default function PostTitle({ text }: PostTitleProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: horizontalScale(16),
    marginTop: verticalScale(12),
  },
  text: {
    fontSize: moderateScale(17),
    fontWeight: "600",
    color: "#000",
    lineHeight: verticalScale(22),
  },
});
