import React from "react";
import { View, Text, StyleSheet, FlatList, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "@/theme/Metrics";

interface Speaker {
  id: number | string;
  Name: string;
  Image?: string;
}

interface Props {
  speakers: Speaker[];
}

export default function Speakers({ speakers = [] }: Props) {
  // ✅ No speakers fallback
  if (!speakers || speakers.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.sectionTitle}>Speakers</Text>

        <Text style={styles.noDataText}>No speakers available</Text>

      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Speakers</Text>
      <FlatList
        data={speakers}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.speakerItem}>
            {item.Image ? (
              <Image source={{ uri: item.Image }} style={styles.speakerImage} />
            ) : (
              <View style={styles.placeholder}>
                <MaterialIcons name="person" size={40} color="#fff" />
              </View>
            )}
            <Text style={styles.speakerName}>{item.Name}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(16),
  },
  sectionTitle: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    marginBottom: verticalScale(12),
  },
  noDataContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F9F9F9",
    borderRadius: 8,
    paddingVertical: verticalScale(12),
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  noDataText: {
    marginLeft: 6,
    fontSize: moderateScale(14),
    color: "#999",
    fontWeight: "500",
    textAlign: "center"
  },
  speakerItem: {
    alignItems: "center",
    marginRight: horizontalScale(20),
    width: horizontalScale(90), // enough for wrapping names
  },
  speakerImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: verticalScale(6),
  },
  placeholder: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#EA2934",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: verticalScale(6),
  },
  speakerName: {
    fontSize: moderateScale(13),
    fontWeight: "500",
    textAlign: "center",
    flexWrap: "wrap",
    color: "#000",
  },
});
