import React from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Props {
  isEditing: boolean;
  profession: string;
  setProfession: (v: string) => void;
  interests: string[];
  selectedInterests: string[];
  setIsModalVisible: (v: boolean) => void;
}

export default function ProfileProfessionInterests({
  isEditing,
  profession,
  setProfession,
  interests,
  selectedInterests,
  setIsModalVisible,
}: Props) {
  const renderTags = (tags: string[]) => {
    return tags.length > 0 ? (
      <View style={styles.tagsRow}>
        {tags.map((tag, i) => (
          <Text key={i} style={styles.tag}>
            {tag}
          </Text>
        ))}
      </View>
    ) : (
      <Text style={styles.noInterest}>No interests added</Text>
    );
  };

  return (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>Profession & Interests</Text>
      {isEditing ? (
        <>
          <TextInput
            style={styles.input}
            value={profession}
            onChangeText={setProfession}
            placeholder="Profession"
          />
          <View style={styles.interestsHeader}>
            <Text style={[styles.sectionTitle, { fontSize: moderateScale(14) }]}>
              Interests
            </Text>
            <TouchableOpacity onPress={() => setIsModalVisible(true)}>
              <Text style={styles.addText}>Add +</Text>
            </TouchableOpacity>
          </View>
          {renderTags(selectedInterests)}
        </>
      ) : (
        <>
          <Text style={styles.value}>{profession}</Text>
          <Text style={[styles.sectionTitle, { fontSize: moderateScale(14) }]}>
            Interests
          </Text>
          {renderTags(interests)}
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
  value: {
    fontSize: moderateScale(14),
    color: "#000",
    fontWeight: "500",
  },
  interestsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  addText: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#EA2934",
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
  noInterest: {
    fontSize: moderateScale(13),
    color: "#888",
    marginTop: verticalScale(4),
  },
});
