import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  StyleSheet,
  Platform,
  StatusBar,
} from "react-native";
import Octicons from "@expo/vector-icons/Octicons";
import { MaterialIcons } from "@expo/vector-icons";
import { usePathname,useRouter } from "expo-router";
import { router } from "expo-router";
import LoginPromptModal from "@components/ui/LoginPromptModal";
import { useAuth } from "@/contexts/AuthContext";

import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../../theme/Metrics";
import { useHeaderTopPadding, getDeviceSafeAreaAdjustment } from "../../utils/safeAreaUtils";

// const router = useRouter();

type HeaderProps = {
  location?: string;
  notifications?: number;
  isUserLoggedIn?: boolean;
  avatar?: string | null;
  isLocationEnabled?: boolean;
  topInset?: number;
};

export default function Header({
    location = "New Jersey",
    notifications = 0,
    isUserLoggedIn = false,
    avatar = null,
    isLocationEnabled = false,
    topInset = 0,
    }: HeaderProps) {

  const { user } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const pathname = usePathname();
  console.log("Current Pathname:", pathname);
  const isHome = pathname === "/";

  const getTabTitle = () => {
    const tab = pathname.replace("/", "");
    console.log("Current Tab:", tab);
    if (!tab) return "Home";
    return tab.charAt(0).toUpperCase() + tab.slice(1);
  };

  // Use the custom hook for proper top padding calculation
  const { topPadding } = useHeaderTopPadding(topInset);
  const { extraPadding } = getDeviceSafeAreaAdjustment();
  
  // Add extra padding for specific devices like Pixel 6
  const finalTopPadding = topPadding + extraPadding;

  const handleProfilePress = () => {
    if (user) {
      router.push("/profile");
    } else {
      setShowLoginModal(true);
    }
  };

  return (
    <View style={[styles.safeArea, { paddingTop: finalTopPadding }]}>
    {/* <View style={styles.divider} /> */}
      <View style={styles.container}>
        {/* LEFT SECTION */}
        <View style={styles.leftContainer}>
          {isHome ? (
            isLocationEnabled ? (
              <>
                <Octicons
                  name="location"
                  size={moderateScale(22)}
                  color="#000"
                />
                <Text style={styles.locationText}>{location}</Text>
              </>
            ) : (
              <Text style={styles.titleText}>Home</Text>
            )
          ) : (
            <Text style={styles.titleText}>{getTabTitle()}</Text>
          )}
        </View>

        {/* RIGHT SECTION */}
        <View style={styles.rightContainer}>
        <TouchableOpacity
          style={styles.notificationWrapper}
          onPress={() => router.push("/notifications/notifications")}
        >
          <MaterialIcons
            name="notifications-none"
            size={moderateScale(26)}
            color="#000"
          />
          {notifications > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{notifications}</Text>
            </View>
          )}
        </TouchableOpacity>

        {/* 👤 Profile Icon */}
        <TouchableOpacity onPress={handleProfilePress}>
          <View style={styles.avatarContainer}>
            {isUserLoggedIn && avatar ? (
              <Image source={{ uri: avatar }} style={styles.profileImage} />
            ) : (
              <MaterialIcons name="person" size={26} color="#888" />
            )}
          </View>
        </TouchableOpacity>
        </View>
      </View>
      <LoginPromptModal
        visible={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />

    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: "#FFF",
  },
  container: {
    height: verticalScale(72),
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(12),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF",
    borderBottomWidth: verticalScale(1),
    borderTopWidth: verticalScale(0.1),
    borderBottomColor: "#D7D7D7",
    boxShadow:"0px 4px 8px 0px #0000001F"
  },
  leftContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  locationText: {
    fontFamily: Platform.OS === "ios" ? "SF Pro Display" : "sans-serif",
    fontWeight: "700",
    fontSize: moderateScale(20),
    lineHeight: moderateScale(20),
    letterSpacing: 0.5,
    color: "#000",
    marginLeft: horizontalScale(6),
  },
  titleText: {
    fontFamily: Platform.OS === "ios" ? "SF Pro Display" : "sans-serif",
    fontWeight: "700",
    fontSize: moderateScale(20),
    color: "#000",
  },
  rightContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  notificationWrapper: {
    marginRight: horizontalScale(16),
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -6,
    backgroundColor: "#EA2934",
    borderRadius: moderateScale(10),
    paddingHorizontal: horizontalScale(5),
    paddingVertical: verticalScale(1),
    minWidth: moderateScale(18),
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    color: "#FFF",
    fontSize: moderateScale(10),
    fontWeight: "600",
  },
  avatarContainer: {
    width: horizontalScale(40),
    height: verticalScale(40),
    borderRadius: moderateScale(20),
    backgroundColor: "#E6E6E6",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  profileImage: {
    width: horizontalScale(40),
    height: verticalScale(40),
    borderRadius: moderateScale(20),
  },
  divider: {
    height: 1,                      // thin line
    backgroundColor: '#D7D7D7',     // light gray
    width: '100%',
  },
});
