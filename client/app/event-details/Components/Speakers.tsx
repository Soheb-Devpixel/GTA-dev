import React from "react";
import { View, Text, StyleSheet, FlatList, Image } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Speaker {
  id: number;
  name: string;
  image?: string; // made optional
}

interface Props {
  speakers: Speaker[];
}

export default function Speakers({ speakers }: Props) {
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
            {item.image ? (
              <Image source={{ uri: item.image }} style={styles.speakerImage} />
            ) : (
              <View style={styles.placeholder}>
                <MaterialIcons name="person" size={40} color="#fff" />
              </View>
            )}
            <Text style={styles.speakerName} numberOfLines={1}>
              {item.name}
            </Text>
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
    fontSize: moderateScale(18),
    fontWeight: "700",
    marginBottom: verticalScale(12),
  },
  speakerItem: {
    alignItems: "center",
    marginRight: horizontalScale(12),
  },
  speakerImage: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: verticalScale(8),
  },
  placeholder: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: "#EA2934",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: verticalScale(8),
  },
  speakerName: {
    fontSize: moderateScale(12),
    fontWeight: "500",
    textAlign: "center",
    maxWidth: 80,
  },
});
