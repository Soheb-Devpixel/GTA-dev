import React, { useState } from "react";
import { StyleSheet, View } from "react-native";
import {
  horizontalScale,
  verticalScale,
} from "../theme/Metrics";

import Explore from "@/events/Explore";
import MyEvents from "@/events/MyEvents";
import SavedEvents from "@/events/SavedEvents";
import Header from "@components/ui/Header";
import Tabs from "@components/ui/Tabs";

export default function Events() {
  const [selectedTab, setSelectedTab] = useState(0);

  const tabs = [
    { label: "Explore" },
    { label: "My Events" },
    { label: "Saved Events" },
  ];

  const handleTabPress = (index) => setSelectedTab(index);

  const renderContent = () => {
    switch (selectedTab) {
      case 0:
        return <Explore />;
      case 1:
        return <MyEvents />;
      case 2:
        return <SavedEvents />;
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      <Header />
      <Tabs tabs={tabs} onTabChange={handleTabPress} defaultIndex={selectedTab} />
      <View style={styles.content}>{renderContent()}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  content: {
    flex: 1,
  },
});
