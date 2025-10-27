import { Tabs } from "expo-router";
import { Colors } from "@/theme/color";
import { moderateScale } from "@/theme/Metrics";

export default function GroupTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.red500 || "#EA2934",
        tabBarInactiveTintColor: "#8E8E93",
        tabBarLabelStyle: {
          fontSize: moderateScale(13),
          fontWeight: "600",
        },
        tabBarStyle: {
          backgroundColor: "#fff",
          borderBottomWidth: 1,
          borderBottomColor: "#EDEDED",
        },
      }}
    >
      <Tabs.Screen name="activity" options={{ title: "Activity" }} />
      <Tabs.Screen name="events" options={{ title: "Events" }} />
      <Tabs.Screen name="people" options={{ title: "People" }} />
    </Tabs>
  );
}
