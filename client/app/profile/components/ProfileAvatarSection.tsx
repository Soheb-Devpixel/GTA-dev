import React from "react";
import { View, Text, Image, TouchableOpacity, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Props {
  isEditing: boolean;
  name: string;
  setName: (v: string) => void;
  bio: string;
  setBio: (v: string) => void;
  image: string | null;
  pickImage: () => Promise<void>;
}

export default function ProfileAvatarSection({
  isEditing,
  name,
  setName,
  bio,
  setBio,
  image,
  pickImage,
}: Props) {
  return (
    <View style={styles.profileEditContainer}>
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

      {isEditing ? (
        <>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            value={name}
            onChangeText={setName}
          />

          <Text style={[styles.label, { marginTop: verticalScale(10) }]}>Bio</Text>
          <TextInput
            style={[styles.input, { height: verticalScale(90), textAlignVertical: "top" }]}
            placeholder="Enter your bio"
            value={bio}
            onChangeText={setBio}
            multiline
            maxLength={200}
          />
          <Text style={styles.wordCount}>{bio.length}/200 words</Text>
        </>
      ) : (
        <>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.bio}>{bio}</Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  profileEditContainer: {
    backgroundColor: "#fff",
    alignItems: "center",
    paddingTop: verticalScale(24),
    paddingBottom: verticalScale(16),
    paddingHorizontal: horizontalScale(16),
  },
  avatarWrapper: { position: "relative", marginBottom: verticalScale(12) },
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
  label: {
    fontSize: moderateScale(13),
    fontWeight: "600",
    color: "#777",
    marginBottom: verticalScale(3),
    alignSelf: "stretch",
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
    alignSelf: "stretch",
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
  wordCount: {
    color: "#888",
    fontSize: moderateScale(12),
    marginTop: 4,
    textAlign: "right",
    alignSelf: "stretch",
  },
});
