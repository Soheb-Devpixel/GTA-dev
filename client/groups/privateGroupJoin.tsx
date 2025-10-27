import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context"; // 👈 modern safe area
import GroupHeader from "@components/ui/groupHeader";
import Tabs from "@components/ui/Tabs";
import PrivateGroupAccess from "@components/ui/privateGroupAccess";
import PrimaryButton from "@components/ui/primaryButton";
import { horizontalScale, verticalScale } from "@/theme/Metrics";

export default function PrivateGroupJoin() {
  const tabItems = [
    { label: "Activity" },
    { label: "Events", count: 12 },
    { label: "People", count: 12 },
  ];

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
      <View style={styles.page}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <GroupHeader
            name="GTA Cityname"
            type="Private"
            // image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
          />
          <Tabs tabs={tabItems} defaultIndex={0} />
          <PrivateGroupAccess />
        </ScrollView>

        <View style={styles.buttonContainer}>
          <PrimaryButton
            label="Request to Join"
            onPress={() => console.log("Request to Join pressed!")}
            // icon="lock-closed"
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  page: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContainer: {
    paddingBottom: verticalScale(120),
  },
  buttonContainer: {
    padding: horizontalScale(16),
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: -2 },
    elevation: 3,
  },
});
