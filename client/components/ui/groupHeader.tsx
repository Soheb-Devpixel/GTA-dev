import React, { useState } from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { horizontalScale, moderateScale, verticalScale } from "@/theme/Metrics";
import { Href, useRouter } from "expo-router";

interface GroupHeaderProps {
  name: string;
  type: "Public" | "Private";
  image?: string;
  backPath?: Href;
  showMenu?: boolean;
  showFavorite?: boolean; // ✅ new optional prop
  favorite?: boolean;
}

const GroupHeader: React.FC<GroupHeaderProps> = ({
  name,
  type,
  image,
  backPath,
  showMenu = true,
  showFavorite = true,
  favorite = false,
}) => {
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(favorite);

  const handleBack = () => {
    if (backPath) router.push(backPath);
    else router.back();
  };

  const toggleFavorite = () => {
    setIsFavorite((prev) => !prev);
    console.log(`❤️ Favorite toggled for ${name}:`, !isFavorite);
  };

  return (
    <View style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity onPress={handleBack} activeOpacity={0.7}>
        <Ionicons
          name="chevron-back"
          size={moderateScale(28)}
          color="#171A1F"
          style={styles.backIcon}
        />
      </TouchableOpacity>

      {/* Group Info */}
      <View style={styles.groupInfo}>
        {image ? (
          <Image source={{ uri: image }} style={styles.avatar} />
        ) : (
          <View style={[styles.avatar, styles.placeholder]} />
        )}

        <View style={styles.textContainer}>
          <Text style={styles.groupName} numberOfLines={2}>
            {name}
          </Text>
          <View style={styles.typeBadge}>
            <Ionicons
              name={type === "Public" ? "globe-outline" : "lock-closed-outline"}
              size={moderateScale(12)}
              color="#6E6E73"
            />
            <Text style={styles.typeText}>{type}</Text>
          </View>
        </View>
      </View>

      {/* ❤️ Favorite (optional) */}
      {showFavorite && (
        <TouchableOpacity
          onPress={toggleFavorite}
          activeOpacity={0.8}
          style={styles.iconButton}
        >
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={moderateScale(28)}
            color={isFavorite ? "#EA2934" : "#6E6E73"}
          />
        </TouchableOpacity>
      )}

      {/* ⋮ Menu (optional) */}
      {showMenu && (
        <TouchableOpacity activeOpacity={0.7} style={styles.iconButton}>
          <Ionicons
            name="ellipsis-vertical"
            size={moderateScale(20)}
            color="#171A1F"
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

export default GroupHeader;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: horizontalScale(12),
    paddingVertical: verticalScale(12),
    backgroundColor: "#FFF",
    borderBottomWidth: 2,
    borderBottomColor: "#E0E0E0",
    borderTopWidth: 2,
    borderTopColor: "#E0E0E0",
  },
  backIcon: {
    marginRight: horizontalScale(12),
  },
  groupInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(8),
  },
  avatar: {
    width: horizontalScale(48),
    height: horizontalScale(48),
    borderRadius: horizontalScale(8),
  },
  placeholder: {
    backgroundColor: "#DDD",
  },
  textContainer: {
    flex: 1,
    justifyContent: "center",
  },
  groupName: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    color: "#171A1F",
  },
  typeBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F5F5F5",
    borderRadius: horizontalScale(12),
    paddingHorizontal: horizontalScale(6),
    paddingVertical: verticalScale(3),
    marginTop: verticalScale(2),
    alignSelf: "flex-start",
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  typeText: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#6E6E73",
    marginLeft: horizontalScale(4),
  },
  iconButton: {
    paddingHorizontal: horizontalScale(6),
  },
});
