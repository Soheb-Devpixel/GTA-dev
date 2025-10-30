import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "@/theme/Metrics";

export default function ProfileScreen() {
  const params = useLocalSearchParams();

  // 🧠 Initial Profile Data
  const [profile, setProfile] = useState({
    name: "Elon Reddy",
    location: "Hyderabad, India",
    phone: "+91 98123 45652",
    email: "user@example.com",
    profession: "Real Estate Agent",
    bio: "Hi there! I’m Elon, a passionate real estate agent with a decade of experience in the industry. I mainly operate in the Hyderabad region.",
    interests: [
      "Business",
      "Real Estate",
      "Cultural",
      "Tech & Startups",
      "Social Causes",
    ],
    social: {
      instagram: "https://www.instagram.com/",
      linkedin: "https://www.linkedin.com/",
      whatsapp: "https://wa.me/",
      x: "https://x.com/",
      facebook: "https://www.facebook.com/",
    },
  });

  // 🟢 When returning from Edit page with updated data
  useEffect(() => {
    if (params.updatedProfile) {
      try {
        const updated = JSON.parse(params.updatedProfile as string);
        setProfile(updated);
      } catch (e) {
        console.warn("Failed to parse updated profile", e);
      }
    }
  }, [params.updatedProfile]);

  const handleEdit = () => {
    router.push({
      pathname: "/profile/edit",
      params: {
        name: profile.name,
        location: profile.location,
        phone: profile.phone,
        email: profile.email,
        profession: profile.profession,
        bio: profile.bio,
        interests: JSON.stringify(profile.interests),
        social: JSON.stringify(profile.social),
      },
    });
  };

  return (
    <ScrollView style={styles.container}>
      {/* 🔙 Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons
            name="chevron-back"
            size={moderateScale(22)}
            color="#000"
          />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Profile</Text>

        <TouchableOpacity onPress={handleEdit}>
          <Ionicons
            name="ellipsis-vertical"
            size={moderateScale(20)}
            color="#000"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.shadowDivider} />

      {/* 🧑 BIO SECTION */}
      <View style={styles.profileSection}>
<View style={styles.avatarCircle}>
  <Text style={styles.avatarText}>
    {profile.name
      ?.split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase()}
  </Text>
</View>


        <Text style={styles.name}>{profile.name}</Text>
        <Text style={styles.bio}>{profile.bio}</Text>
      </View>

      {/* 🏠 ADDRESS + SOCIAL SECTION */}
      <View style={styles.sectionContainer}>
        <View style={styles.infoBlock}>
          <Text style={styles.label}>Location</Text>
          <Text style={styles.value}>{profile.location}</Text>

          <Text style={styles.label}>Phone Number</Text>
          <Text style={styles.value}>{profile.phone}</Text>

          <Text style={styles.label}>Email Address</Text>
          <Text style={styles.value}>{profile.email}</Text>
        </View>

        {/* 🌐 Social Media */}
        <View style={styles.socialContainer}>
          <Text style={styles.label}>Social Media</Text>
          <View style={styles.socialRow}>
            {Object.keys(profile.social).map((key, i) => (
              <Image
                key={i}
                source={getSocialIcon(key)}
                style={styles.socialIcon}
              />
            ))}
          </View>
        </View>
      </View>

      {/* 💼 PROFESSION + INTERESTS SECTION */}
      <View style={styles.sectionContainer}>
        <View style={styles.infoBlock}>
          <Text style={styles.label}>Profession</Text>
          <Text style={styles.value}>{profile.profession}</Text>
        </View>

        <View style={styles.interestsBlock}>
          <Text style={styles.label}>Interests</Text>
          {profile.interests.length > 0 ? (
            <View style={styles.tagsRow}>
              {profile.interests.map((tag, i) => (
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
    </ScrollView>
  );
}

function getSocialIcon(key: string) {
  switch (key) {
    case "instagram":
      return require("../../assets/images/instagram.png");
    case "linkedin":
      return require("../../assets/images/linkedin.png");
    case "whatsapp":
      return require("../../assets/images/whatsapp.png");
    case "facebook":
      return require("../../assets/images/facebook.png");
    case "x":
      return require("../../assets/images/x.png");
    default:
      return require("../../assets/images/x.png");
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(60),
    paddingBottom: verticalScale(20),
  },
  headerTitle: {
    fontSize: moderateScale(20),
    fontWeight: "700",
  },

  shadowDivider: {
    height: 1,
    backgroundColor: "#E5E5E5",
  },

  profileSection: {
    alignItems: "center",
    paddingVertical: verticalScale(24),
    paddingHorizontal: horizontalScale(16),
  },
  avatarCircle: {
    width: horizontalScale(90),
    height: horizontalScale(90),
    borderRadius: moderateScale(45),
    backgroundColor: "#FFEBEE",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  avatarText: {
    fontSize: moderateScale(32),
    fontWeight: "700",
    color: "#000",
  },
  name: {
    fontSize: moderateScale(18),
    fontWeight: "700",
    color: "#000",
    marginBottom: verticalScale(6),
  },
  bio: {
    fontSize: moderateScale(14),
    color: "#373737",
    textAlign: "center",
    lineHeight: verticalScale(20),
    maxWidth: horizontalScale(300),
    fontWeight: "600",
  },

  sectionContainer: {
    backgroundColor: "#fff",
    marginTop: verticalScale(8),
    borderTopWidth: verticalScale(8),
    borderTopColor: "#F2F2F2",
  },
  infoBlock: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(12),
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
  socialContainer: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(12),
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
  interestsBlock: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(12),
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
