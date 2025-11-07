import React from "react";
import { View, Image, ScrollView, StyleSheet, NativeSyntheticEvent, NativeScrollEvent } from "react-native";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../../../theme/Metrics";


interface PostImageSliderProps {
  images?: (string | any)[];
  activeIndex: number;
  onScroll: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}

export default function PostImageSlider({
  images = [],
  activeIndex,
  onScroll,
}: PostImageSliderProps) {
  // ✅ Fallback local images — no missing file errors
  let localImages: any[] = [];
  try {
  localImages = [
    require("../../../assets/images/gta1.jpg"),
    require("../../../assets/images/gta2.jpeg"),
    // Optional third if added later:
    // require("../../../assets/images/gta3.jpeg"),
  ];
} catch (e) {
  console.warn("⚠️ Missing local image:", e);
}


  // ✅ Normalize sources
  const imagesToShow =
    images && images.length > 0
      ? images.map((img) =>
          typeof img === "string" ? { uri: img } : img
        )
      : localImages;

  return (
    <View>
      {/* 🔹 Shadow Divider below header */}
      <View style={styles.shadowDivider} />

      {/* 🔹 Image Slider */}
      <ScrollView
  horizontal
  showsHorizontalScrollIndicator={false}
  onScroll={onScroll}
  scrollEventThrottle={16}
  pagingEnabled
  style={styles.imageScroll}
>
  {imagesToShow.map((img, index) => (
    <Image
      key={index}
      source={img}
      style={[
        styles.galleryImage,
        index === imagesToShow.length - 1 && { marginRight: horizontalScale(16) },
      ]}
      resizeMode="cover"
    />
  ))}
</ScrollView>

      {/* 🔹 Pagination Dots */}
      <View style={styles.dotsContainer}>
        {imagesToShow.map((_, i) => (
          <View
            key={i}
            style={[styles.dot, activeIndex === i && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  imageScroll: {
    marginTop: verticalScale(20),
    paddingHorizontal: horizontalScale(16),
    height: verticalScale(220),
  },
  galleryImage: {
    width: horizontalScale(370),
    height: verticalScale(220),
    borderRadius: moderateScale(16),
    marginRight: horizontalScale(16),
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: verticalScale(8),
  },
  dot: {
    height: moderateScale(8),
    width: moderateScale(8),
    borderRadius: moderateScale(4),
    backgroundColor: "#ccc",
    marginHorizontal: horizontalScale(4),
  },
  activeDot: {
    backgroundColor: "#5E5E5E",
  },
  shadowDivider: {
    height: verticalScale(1),
    backgroundColor: "#E5E5E5",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 3,
    marginBottom: verticalScale(10),
  },
});
