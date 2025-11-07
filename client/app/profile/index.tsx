import React, { useEffect, useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { verticalScale } from "@/theme/Metrics";

// 🔹 Import components
import HeaderProfile from "./components/HeaderProfile";
import AvatarProfile from "./components/AvatarProfile";
import PersonalInfoProfile from "./components/PersonalInfoProfile";
import SocialMediaProfile from "./components/SocialMediaProfile";
import ProfessionInterestsProfile from "./components/ProfessionInterestsProfile";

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

  // 🟢 Update profile when returning from edit page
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

  // ✏️ Navigate to Edit Screen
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
    <View style={styles.container}>
      {/* Header */}
      <HeaderProfile handleEdit={handleEdit} />

      {/* Scrollable Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: verticalScale(40) }}
      >
        <AvatarProfile name={profile.name} bio={profile.bio} />

        <PersonalInfoProfile
          location={profile.location}
          phone={profile.phone}
          email={profile.email}
        />

        <SocialMediaProfile social={profile.social} />

        <ProfessionInterestsProfile
          profession={profile.profession}
          interests={profile.interests}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F4F4F4" },
});
