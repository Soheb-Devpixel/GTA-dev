import React from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";
import { moderateScale } from "@/theme/Metrics";

interface SpinnerProps {
  size?: "small" | "large";
  color?: string;
  fullScreen?: boolean;
  backgroundColor?: string;
}

const Spinner: React.FC<SpinnerProps> = ({
  size = "large",
  color = "#EA2934",
  fullScreen = false,
  backgroundColor = "rgba(255,255,255,0.7)",
}) => {
  if (fullScreen) {
    return (
      <View style={[styles.fullScreenContainer, { backgroundColor }]}>
        <ActivityIndicator size={size} color={color} />
      </View>
    );
  }

  return (
    <View style={styles.inlineContainer}>
      <ActivityIndicator size={size} color={color} />
    </View>
  );
};

const styles = StyleSheet.create({
  inlineContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: moderateScale(10),
  },
  fullScreenContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});

export default Spinner;
