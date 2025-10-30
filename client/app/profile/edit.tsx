import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Alert,
  Modal,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { router, useLocalSearchParams } from "expo-router";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "@/theme/Metrics";

export default function EditProfileScreen() {
  const params = useLocalSearchParams();

  // ✅ Parse incoming params safely
  const safeParse = (value: any, fallback: any) => {
    try {
      return value ? JSON.parse(value as string) : fallback;
    } catch {
      return fallback;
    }
  };

  // 🧠 Profile data (from params or defaults)
  const [isEditing, setIsEditing] = useState(false);
  const [image, setImage] = useState<string | null>(null);
  const [bio, setBio] = useState((params.bio as string) || "");
  const [location, setLocation] = useState((params.location as string) || "Hyderabad, India");
  const [phone, setPhone] = useState((params.phone as string) || "+91 98123 45652");
  const [email, setEmail] = useState((params.email as string) || "user@example.com");
  const [profession, setProfession] = useState((params.profession as string) || "Real Estate Agent");
  const [interests, setInterests] = useState<string[]>(safeParse(params.interests, []));
  const [social, setSocial] = useState<Record<string, string>>(
    safeParse(params.social, {
      instagram: "",
      linkedin: "",
      whatsapp: "",
      facebook: "",
      twitter: "",
    })
  );

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(interests);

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

  /** 🖼️ Pick Image */
  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permission.status !== "granted") {
      Alert.alert("Permission required", "Please allow photo access.");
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

  /** 💾 Save */
  const handleSave = () => {
    setInterests(selectedInterests);
    setIsEditing(false);
  };

  /** 🎯 Toggle Interest */
  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest]
    );
  };

  /** ✅ Save from modal */
  const saveInterests = () => {
    setInterests(selectedInterests);
    setIsModalVisible(false);
  };

  const name = (params.name as string) || "Elon Reddy";

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.iconWrapper}>
          <Ionicons name="chevron-back" size={moderateScale(22)} color="#000" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>My Profile</Text>

        <View style={styles.iconWrapper}>
          {!isEditing && (
            <TouchableOpacity onPress={() => setIsEditing(true)}>
              <Image
                source={require("../../assets/images/edit.png")}
                style={{ width: moderateScale(22), height: moderateScale(22) }}
                resizeMode="contain"
              />
            </TouchableOpacity>
          )}
        </View>
      </View>

      <View style={styles.shadowDivider} />

      {/* Profile Section */}
      <View style={styles.profileSection}>
        <View style={styles.avatarWrapper}>
          {image ? (
            <Image source={{ uri: image }} style={styles.avatarCircle} />
          ) : (
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>
                {name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase()}
              </Text>
            </View>
          )}

          {isEditing && (
            <TouchableOpacity style={styles.addIcon} onPress={pickImage}>
              <Ionicons name="add" size={moderateScale(18)} color="#fff" />
            </TouchableOpacity>
          )}
        </View>

        <Text style={styles.name}>{name}</Text>

        {isEditing ? (
          <View style={{ width: "100%", alignItems: "center" }}>
            <TextInput
              style={styles.bioInput}
              placeholder="Enter your bio"
              value={bio}
              onChangeText={setBio}
              multiline
              maxLength={200}
            />
            <Text style={styles.wordCount}>{bio.length}/200 words</Text>
          </View>
        ) : (
          <Text style={styles.bio}>{bio}</Text>
        )}
      </View>

      {/* Toggle View/Edit Mode */}
      {!isEditing ? (
        <>
          <View style={styles.sectionContainer}>
            <Text style={styles.label}>Location</Text>
            <Text style={styles.value}>{location}</Text>

            <Text style={styles.label}>Phone Number</Text>
            <Text style={styles.value}>{phone}</Text>

            <Text style={styles.label}>Email Address</Text>
            <Text style={styles.value}>{email}</Text>

            <Text style={[styles.label, { marginTop: verticalScale(10) }]}>Social Media</Text>
            <View style={styles.socialRow}>
              {Object.keys(social).map((key, i) => (
                <Image key={i} source={getSocialIcon(key)} style={styles.socialIcon} />
              ))}
            </View>
          </View>

          <View style={styles.sectionContainer}>
            <Text style={styles.label}>Profession</Text>
            <Text style={styles.value}>{profession}</Text>

            <Text style={[styles.label, { marginTop: verticalScale(10) }]}>Interests</Text>
            {interests.length > 0 ? (
              <View style={styles.tagsRow}>
                {interests.map((tag, i) => (
                  <Text key={i} style={styles.tag}>
                    {tag}
                  </Text>
                ))}
              </View>
            ) : (
              <Text style={styles.noInterest}>No interests added</Text>
            )}
          </View>
        </>
      ) : (
        <>
          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Personal Details</Text>

            <TextInput
              style={styles.input}
              placeholder="Location"
              value={location}
              onChangeText={setLocation}
            />
            <TextInput
              style={styles.input}
              placeholder="Phone Number"
              value={phone}
              onChangeText={setPhone}
            />
            <TextInput
              style={styles.input}
              placeholder="Email Address"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>Social Media</Text>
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
          </View>

          <View style={styles.sectionContainer}>
            <Text style={styles.sectionTitle}>About You</Text>
            <TextInput
              style={styles.input}
              placeholder="Profession"
              value={profession}
              onChangeText={setProfession}
            />
          </View>

          <View style={styles.sectionContainer}>
            <View style={styles.interestsHeader}>
              <Text style={styles.sectionTitle}>Interests</Text>
              <TouchableOpacity onPress={() => setIsModalVisible(true)}>
                <Text style={styles.addText}>Add +</Text>
              </TouchableOpacity>
            </View>
            {selectedInterests.length > 0 ? (
              <View style={styles.tagsRow}>
                {selectedInterests.map((tag, i) => (
                  <Text key={i} style={styles.tag}>
                    {tag}
                  </Text>
                ))}
              </View>
            ) : (
              <Text style={styles.noInterest}>No interests added</Text>
            )}
          </View>

          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </>
      )}

      {/* Modal */}
{/* ✅ Interests Modal */}
<Modal
  visible={isModalVisible}
  animationType="slide"
  transparent
  onRequestClose={() => setIsModalVisible(false)}
>
  <View style={styles.modalOverlay}>
    <View style={styles.modalContainer}>
      {/* Header */}
      <View style={styles.modalHeader}>
        <Text style={styles.modalTitle}>Select Your Interests</Text>
        <TouchableOpacity onPress={() => setIsModalVisible(false)}>
          <Ionicons name="close" size={moderateScale(22)} color="#000" />
        </TouchableOpacity>
      </View>

      {/* Selected */}
      <Text style={styles.modalSubTitle}>Selected</Text>
      {selectedInterests.length > 0 ? (
        <View style={styles.tagsRow}>
          {selectedInterests.map((tag, i) => (
            <Text key={i} style={styles.tag}>
              {tag}
            </Text>
          ))}
        </View>
      ) : (
        <Text style={styles.noInterest}>No interests added</Text>
      )}

      {/* Options */}
      <Text style={[styles.modalSubTitle, { marginTop: verticalScale(12) }]}>
        Options
      </Text>

      <View style={styles.tagsRow}>
        {availableInterests.map((option, i) => {
          const isSelected = selectedInterests.includes(option);
          return (
            <TouchableOpacity
              key={i}
              onPress={() => toggleInterest(option)}
              style={[
                styles.optionTagBox,
                isSelected && styles.optionTagBoxActive,
              ]}
            >
              <Text
                style={[
                  styles.optionTextBox,
                  isSelected && styles.optionTextBoxActive,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButtonModal} onPress={saveInterests}>
        <Text style={styles.saveButtonText}>Save Changes</Text>
      </TouchableOpacity>
    </View>
  </View>
</Modal>


    </ScrollView>
  );
}

/** 🖼️ Social Icon Helper */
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
    case "twitter":
      return require("../../assets/images/x.png");
    default:
      return require("../../assets/images/x.png");
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(60),
    paddingBottom: verticalScale(20),
  },
  iconWrapper: { width: horizontalScale(30), alignItems: "center" },
  headerTitle: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    flex: 1,
    textAlign: "center",
  },
  shadowDivider: { height: 1, backgroundColor: "#E5E5E5" },
  profileSection: {
    alignItems: "center",
    paddingVertical: verticalScale(24),
    paddingHorizontal: horizontalScale(16),
  },
  avatarWrapper: { position: "relative" },
  avatarCircle: {
    width: horizontalScale(100),
    height: horizontalScale(100),
    borderRadius: moderateScale(50),
    backgroundColor: "#FFEBEE",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: { fontSize: moderateScale(32), fontWeight: "700", color: "#000" },
  addIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    backgroundColor: "#EA2934",
    width: moderateScale(28),
    height: moderateScale(28),
    borderRadius: moderateScale(14),
    justifyContent: "center",
    alignItems: "center",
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
  bioInput: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: moderateScale(12),
    padding: moderateScale(12),
    minHeight: verticalScale(70),
    textAlignVertical: "top",
  },
  wordCount: { color: "#888", fontSize: moderateScale(12), marginTop: 4, paddingRight: horizontalScale(-10),
paddingLeft: horizontalScale(235),
 },
  sectionContainer: {
    backgroundColor: "#fff",
    marginTop: verticalScale(8),
    borderTopWidth: verticalScale(8),
    borderTopColor: "#F2F2F2",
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
  sectionTitle: {
    fontSize: moderateScale(15),
    fontWeight: "700",
    color: "#000",
    marginBottom: verticalScale(10),
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(12),
    paddingHorizontal: horizontalScale(16),
    marginBottom: verticalScale(10),
    fontSize: moderateScale(14),
    backgroundColor: "#fff",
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
    borderRadius: moderateScale(16),
    fontSize: moderateScale(13),
    fontWeight: "500",
  },
  interestsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(8),
  },
  addText: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#EA2934",
  },
  noInterest: {
    fontSize: moderateScale(13),
    color: "#888",
    //fontStyle: "italic",
    marginTop: verticalScale(4),
  },
  saveButton: {
    backgroundColor: "#EA2934",
    margin: horizontalScale(16),
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(14),
    alignItems: "center",
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: moderateScale(16),
  },
  modalOverlay: {
  flex: 1,
  justifyContent: "flex-end",
  backgroundColor: "rgba(0,0,0,0.6)", // Darker overlay fills entire screen
},

  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    paddingHorizontal: horizontalScale(20),
    paddingVertical: verticalScale(20),
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  modalTitle: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: "#000",
  },
  optionTagBox: {
  backgroundColor: "#FDEBEB",   // soft pink
  borderRadius: moderateScale(8),
  borderWidth: 1,
  borderColor: "#FDEBEB",
  paddingHorizontal: horizontalScale(14),
  paddingVertical: verticalScale(10),
  marginRight: horizontalScale(8),
  marginBottom: verticalScale(8),
},

optionTagBoxActive: {
  backgroundColor: "#D10000",   // solid red when selected
  borderColor: "#D10000",
},

optionTextBox: {
  color: "#D10000",
  fontSize: moderateScale(13),
  fontWeight: "500",
},

optionTextBoxActive: {
  color: "#fff",                // white text for selected
},

saveButtonModal: {
  backgroundColor: "#D10000",
  marginTop: verticalScale(16),
  borderRadius: moderateScale(12),
  paddingVertical: verticalScale(14),
  alignItems: "center",
},


});
