import React from "react";
import { View, Text, TouchableOpacity, Image, TextInput, StyleSheet } from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Props {
  isEditing: boolean;
  social: Record<string, string>;
  setSocial: (v: Record<string, string>) => void;
  handleSocialPress: (url: string) => void;
}

export default function ProfileSocialMedia({
  isEditing,
  social,
  setSocial,
  handleSocialPress,
}: Props) {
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
      case "twitter":
        return require("../../../assets/images/x.png");
      default:
        return require("../../../assets/images/x.png");
    }
  };

  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>Social Media</Text>

      {!isEditing ? (
        <View style={styles.socialRow}>
          {Object.entries(social).map(([key, url]) => (
            <TouchableOpacity key={key} onPress={() => handleSocialPress(url)}>
              <Image source={getSocialIcon(key)} style={styles.socialIcon} />
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <>
          {Object.entries(social).map(([key, value]) => (
            <View key={key} style={styles.iconInputContainer}>
              <TextInput
                style={styles.iconInput}
                placeholder={`${key.charAt(0).toUpperCase() + key.slice(1)} Profile URL`}
                value={value}
                onChangeText={(text) => setSocial({ ...social, [key]: text })}
              />
              <Image source={getSocialIcon(key)} style={styles.socialIconInside} />
            </View>
          ))}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    backgroundColor: "#fff",
    marginTop: verticalScale(6),
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(12),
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
    gap: horizontalScale(16),
    marginTop: verticalScale(8),
  },
  socialIcon: {
    width: horizontalScale(36),
    height: horizontalScale(36),
    borderRadius: moderateScale(8),
  },
  iconInputContainer: { position: "relative", marginBottom: verticalScale(12) },
  iconInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(12),
    paddingHorizontal: horizontalScale(16),
    fontSize: moderateScale(14),
    backgroundColor: "#fff",
    paddingRight: horizontalScale(50),
  },
  socialIconInside: {
    position: "absolute",
    right: horizontalScale(12),
    top: verticalScale(12),
    width: horizontalScale(24),
    height: horizontalScale(24),
  },
});
