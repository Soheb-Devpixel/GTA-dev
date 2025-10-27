import React from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import GroupHeader from "@components/ui/groupHeader";
import Tabs from "@components/ui/Tabs";
import PublicGroupInfo from "@components/ui/publicGroupJoinInfo";
import PrimaryButton from "@components/ui/primaryButton";
import { verticalScale, horizontalScale } from "@/theme/Metrics";
import { Router, useRouter } from "expo-router";

export default function PublicGroupJoin() {
  const router = useRouter();
  const tabItems = [
    { label: "Activity" },
    { label: "Events", count: 12 },
    { label: "People", count: 12 },
  ];

  const description = `Join our vibrant photography group, where creativity meets community! Whether you're a seasoned pro or just starting out, we welcome all skill levels. Our group hosts regular meetups, workshops, and photo walks, providing a fantastic opportunity to learn from each other and share tips. You'll have the chance to explore various photography styles, from landscape to portrait, and participate in exciting challenges that will push your creative boundaries. Plus, we organize monthly exhibitions to showcase our members' work. Connect with fellow photography enthusiasts, gain inspiration, and enhance your skills in a supportive environment. Let's capture the world together, one frame at a time!`;

  const rules = [
    "Respect everyone's creative journey and provide constructive feedback.",
    "Share your work regularly to inspire others and foster collaboration.",
    "Attend at least one meetup each month to stay connected and build skills.",
  ];

  return (
    <View style={styles.container}>
      {/* Fixed header and tabs */}
      <GroupHeader
        name="Hyderabad Photography"
        type="Public"
        // image="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
      />

      <Tabs tabs={tabItems} defaultIndex={0} />

      {/* Scrollable only the content part */}
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={{ paddingBottom: verticalScale(120) }}
        showsVerticalScrollIndicator={false}
      >
        <PublicGroupInfo description={description} rules={rules} />
      </ScrollView>

      {/* Fixed Join Button */}
      <View style={styles.fixedButtonContainer}>
        <PrimaryButton
  label="Join Group"
  onPress={() =>
  router.push({
    pathname: "/group_screens/[group]",
    params: { group: "123" },
  })
}
/>

      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollArea: {
    flex: 1,
    paddingHorizontal: horizontalScale(0),
  },
  fixedButtonContainer: {
    position: "absolute",
    bottom: verticalScale(24),
    left: horizontalScale(16),
    right: horizontalScale(16),
    backgroundColor:"#FFF"
  },
});
