import React, { useState } from "react";
import {
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Text,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "@/theme/Metrics";

import ProfileHeader from "./components/ProfileHeader";
import ProfileAvatarSection from "./components/ProfileAvatarSection";
import ProfilePersonalInfo from "./components/ProfilePersonalInfo";
import ProfileSocialMedia from "./components/ProfileSocialMedia";
import ProfileProfessionInterests from "./components/ProfileProfessionInterests";
import ProfileInterestsModal from "./components/ProfileInterestsModal";
import ProfileLogoutSection from "./components/ProfileLogoutSection";

export default function EditProfileScreen() {
  const params = useLocalSearchParams();

  const safeParse = (value: any, fallback: any) => {
    try {
      return value ? JSON.parse(value as string) : fallback;
    } catch {
      return fallback;
    }
  };

  // ✅ States
  const [isEditing, setIsEditing] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [bio, setBio] = useState(
    (params.bio as string) ||
      "Hi there! I’m Elon, a passionate real estate agent with a decade of experience in the industry. I mainly operate in the Hyderabad region."
  );
  const [location, setLocation] = useState(
    (params.location as string) || "Hyderabad, India"
  );
  const [phone, setPhone] = useState(
    (params.phone as string) || "+91 98123 45652"
  );
  const [email, setEmail] = useState(
    (params.email as string) || "user@example.com"
  );
  const [profession, setProfession] = useState(
    (params.profession as string) || "Real Estate Agent"
  );
  const [interests, setInterests] = useState<string[]>(
    safeParse(params.interests, [])
  );
  const [social, setSocial] = useState<Record<string, string>>(
    safeParse(params.social, {
      instagram: "https://www.instagram.com/globaltelangana/",
      linkedin: "https://www.linkedin.com/company/globaltelangana/",
      whatsapp: "https://wa.me/919876543210",
      facebook: "https://www.facebook.com/GlobalTelangana/",
      twitter: "https://x.com/globaltelangana",
    })
  );
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedInterests, setSelectedInterests] =
    useState<string[]>(interests);

  const availableInterests = [
    "Fitness",
    "Travel",
    "Photography",
    "Social Work",
    "Real Estate",
    "Business",
    "Cultural",
    "Tech & Startups",
    "Social Causes",
    "Education",
    "Health",
    "Volunteering",
    "Sports",
  ];

  const [name, setName] = useState((params.name as string) || "Elon Reddy");

  // ✅ Pick image
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.status !== "granted") {
      alert("Please allow photo access.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });
    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  // ✅ Save profile
  const handleSave = () => {
    setInterests(selectedInterests);
    setIsEditing(false);
  };

  // ✅ Interests modal logic
  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  const saveInterests = () => {
    setInterests(selectedInterests);
    setIsModalVisible(false);
  };

  // ✅ Open social URLs
  const handleSocialPress = (url: string) => {
    if (url) {
      import("react-native").then(({ Linking }) => Linking.openURL(url));
    }
  };

  return (
    <View style={styles.root}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.kav}
      >
        {/* Header */}
        <ProfileHeader isEditing={isEditing} setIsEditing={setIsEditing} />

        {/* Content */}
        <View style={isEditing ? styles.flex1 : styles.flex0}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              paddingBottom: verticalScale(isEditing ? 200 : 140),
              flexGrow: isEditing ? 1 : 0,
            }}
          >
            <ProfileAvatarSection
              isEditing={isEditing}
              name={name}
              setName={setName}
              bio={bio}
              setBio={setBio}
              image={image}
              pickImage={pickImage}
            />

            <ProfilePersonalInfo
              isEditing={isEditing}
              location={location}
              setLocation={setLocation}
              phone={phone}
              setPhone={setPhone}
              email={email}
              setEmail={setEmail}
            />

            <ProfileSocialMedia
              isEditing={isEditing}
              social={social}
              setSocial={setSocial}
              handleSocialPress={handleSocialPress}
            />

            <ProfileProfessionInterests
              isEditing={isEditing}
              profession={profession}
              setProfession={setProfession}
              interests={interests}
              selectedInterests={selectedInterests}
              setIsModalVisible={setIsModalVisible}
            />

            {!isEditing && <ProfileLogoutSection />}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>

      {/* Sticky Save Button */}
      {isEditing && (
        <View style={styles.stickySaveContainer}>
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Interests Modal */}
      <ProfileInterestsModal
        isModalVisible={isModalVisible}
        setIsModalVisible={setIsModalVisible}
        availableInterests={availableInterests}
        selectedInterests={selectedInterests}
        toggleInterest={toggleInterest}
        saveInterests={saveInterests}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F4F4F4" },
  kav: { flex: 1 },
  flex0: { flex: 0 },
  flex1: { flex: 1 },
  stickySaveContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#fff",
    paddingVertical: verticalScale(16),
    alignItems: "center",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: "#E0E0E0",
  },
  saveButton: {
    backgroundColor: "#EA2934",
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(14),
    alignItems: "center",
    width: "90%",
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: moderateScale(16),
  },
});
