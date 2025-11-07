import React from "react";
import { View, Text, TouchableOpacity, Image, StyleSheet, Alert, Linking } from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Props {
  social: Record<string, string>;
}

export default function SocialMediaProfile({ social }: Props) {
  const handleSocialPress = async (url: string, name: string) => {
    try {
      if (url) {
        const supported = await Linking.canOpenURL(url);
        if (supported) {
          await Linking.openURL(url);
        } else {
          Alert.alert("Invalid Link", `Cannot open ${name} link`);
        }
      } else {
        Alert.alert("No Link Available", `Add your ${name} link`);
      }
    } catch (error) {
      Alert.alert("Error", "Unable to open the link.");
    }
  };

  const getSocialIcon = (key: string) => {
    switch (key) {
      case "instagram":
        return require("../../../assets/images/instagram.png");
      case "linkedin":
        return require("../../../assets/images/linkedin.png");
      case "whatsapp":
        return require("../../../assets/images/whatsapp.png");
      case "facebook":
        return require("../../../assets/images/facebook.png");
      case "x":
        return require("../../../assets/images/x.png");
      default:
        return require("../../../assets/images/x.png");
    }
  };

  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>Social Media</Text>
      <View style={styles.socialRow}>
        {Object.entries(social).map(([key, value], i) => (
          <TouchableOpacity
            key={i}
            activeOpacity={0.7}
            onPress={() => handleSocialPress(value, key)}
          >
            <Image source={getSocialIcon(key)} style={styles.socialIcon} />
          </TouchableOpacity>
        ))}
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
  socialRow: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: horizontalScale(12),
    marginTop: verticalScale(8),
  },
  socialIcon: {
    width: horizontalScale(36),
    height: horizontalScale(36),
    borderRadius: moderateScale(8),
  },
});
