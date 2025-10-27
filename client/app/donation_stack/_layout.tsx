import { Stack } from "expo-router";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";

export default function DonationStackLayout() {
  const navigation = useNavigation();

  return (
    <Stack>
      <Stack.Screen
        name="CampaignDetail"
        options={{
          headerShown: true,
          title: "Campaign Details",
          headerLeft: () => (
            <MaterialIcons
              name="arrow-back"
              size={24}
              color="#000"
              onPress={() => navigation.goBack()}
              style={{ marginLeft: 10 }}
            />
          ),
          headerBackTitle: "",
        }}
      />
    </Stack>
  );
}
