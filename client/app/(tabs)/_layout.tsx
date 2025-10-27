import { MaterialIcons } from "@expo/vector-icons";
import { Tabs, useNavigation } from "expo-router";
import { Image } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { moderateScale } from "../../theme/Metrics";
import { useEffect } from "react";
// import Header from "../../components/ui/Header"


const accountImage = require("../../assets/images/account-image1.png");

export default function TabsLayout() {
  const insets = useSafeAreaInsets();
  const isLocationEnabled = true;
  

  return (
    <Tabs
      screenOptions={{
        // Header for all tabs (uncomment when needed)
        // header: () => (
        //   <Header
        //     location="New Jersey"
        //     notifications={3}
        //     isUserLoggedIn={true}
        //     avatar={Image.resolveAssetSource(accountImage).uri}
        //     isLocationEnabled={isLocationEnabled}
        //   />
        // ),
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown:false,
          title: "Home",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="home" color={color} size={moderateScale(26)} />
          ),
        }}
      />
      <Tabs.Screen
        name="groups"
        options={{
          headerShown:false,
          title: "Groups",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="groups" color={color} size={moderateScale(26)} />
          ),
        }}
      />
      <Tabs.Screen
        name="events"
        options={{
          headerShown:false,
          title: "Events",
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="event" color={color} size={moderateScale(26)} />
          ),
        }}
      />
      <Tabs.Screen
        name="donate"
        options={{
          headerShown:false,
          title: "Donate",
          tabBarIcon: ({ color }) => (
            <MaterialIcons
              name="volunteer-activism"
              color={color}
              size={moderateScale(26)}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="menu"
        options={{
          title: "Menu",
          headerShown:false,
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="settings" color={color} size={moderateScale(26)} />
          ),
        }}
      />
    </Tabs>
  );
}
