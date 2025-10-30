import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  ImageSourcePropType,
} from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

type EmptyStateProps = {
  title: string;
  subtitle: string;
  highlightText?: string;
  image?: ImageSourcePropType;
  onHighlightPress?: () => void;
  gap?: number;
};

export default function EmptyState({
  title,
  subtitle,
  highlightText,
  image,
  onHighlightPress,
  gap = 85,
}: EmptyStateProps) {
  // Split subtitle around highlight text
  const [before, after] = highlightText
    ? subtitle.split(highlightText)
    : [subtitle, ""];

  return (
    <View style={[styles.container, { gap: verticalScale(gap) }]}>
      <View style={styles.content}>
        {image && (
          <Image
            source={image}
            style={styles.image}
            resizeMode="contain"
          />
        )}

        <Text style={styles.title}>{title}</Text>

        <Text style={styles.subtitle}>
          {before}
          {highlightText ? (
            <TouchableOpacity onPress={onHighlightPress}>
              <Text style={styles.highlight}>{highlightText}</Text>
            </TouchableOpacity>
          ) : null}
          {after}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    justifyContent: "center",
    alignItems: "center",
    width: "80%",
  },
  image: {
    width: horizontalScale(120),
    height: verticalScale(100),
    marginBottom: verticalScale(12),
  },
  title: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#333333",
    marginBottom: verticalScale(4),
    textAlign: "center",
  },
  subtitle: {
    fontSize: moderateScale(13),
    color: "#757575",
    textAlign: "center",
  },
  highlight: {
    color: "#EA2934",
    fontWeight: "600",
  },
});
