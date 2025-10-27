import React from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import {
  moderateScale,
  verticalScale,
  horizontalScale,
} from "../../theme/Metrics";
import { Ionicons } from "@expo/vector-icons";

const { width } = Dimensions.get("window");

export default function CampaignDetail() {
  // ✅ Get params sent via router.push()
  const { event } = useLocalSearchParams();
  const router = useRouter();

  // ✅ Parse the event object from string
  const parsedEvent = event ? JSON.parse(event as string) : null;

  if (!parsedEvent) {
    return (
      <View style={styles.empty}>
        <Text>No campaign data</Text>
      </View>
    );
  }

  const {
    image,
    name,
    type,
    raisedFund = 0,
    targetFund = 0,
    targetReachedPercent = 0,
    daysLeft = 0,
    description,
  } = parsedEvent;

  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Campaign Image */}
        <Image source={image} style={styles.image} resizeMode="cover" />

        <View style={styles.content}>
          {/* Campaign Name */}
          <Text style={styles.name}>{name}</Text>

          {/* Contributors Section */}
          <View style={styles.contributorsSection}>
            <View style={styles.contributorsHeader}>
              <Text style={styles.sectionTitle}>Contributors</Text>
              <TouchableOpacity
                style={styles.viewAllRow}
                onPress={() => alert("Show all contributors")}
              >
                <Text style={styles.viewAllText}>View All</Text>
                <Ionicons
                  name="chevron-forward"
                  size={moderateScale(16)}
                  color="#000"
                />
              </TouchableOpacity>
            </View>

            <View style={styles.avatarsRow}>
              {/* Example contributor avatars */}
              <Image
                source={{
                  uri: "https://randomuser.me/api/portraits/men/1.jpg",
                }}
                style={styles.avatar}
              />
              <Image
                source={{
                  uri: "https://randomuser.me/api/portraits/women/2.jpg",
                }}
                style={styles.avatar}
              />
              <Image
                source={{
                  uri: "https://randomuser.me/api/portraits/men/3.jpg",
                }}
                style={styles.avatar}
              />
              <View style={[styles.avatar, styles.initialAvatar]}>
                <Text style={styles.initialText}>SR</Text>
              </View>
              <View style={styles.moreContributors}>
                <Text style={styles.moreText}>+117</Text>
              </View>
            </View>
          </View>

          {/* Type + Time */}
          <View style={styles.row}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>{type}</Text>
            </View>

            <View style={styles.time}>
              <Ionicons
                name="time-outline"
                size={moderateScale(14)}
                color="#FFB803"
              />
              <Text style={styles.daysText}>{daysLeft}d left</Text>
            </View>
          </View>

          {/* Raised vs Target */}
          <View style={styles.fundsRow}>
            <Text style={styles.raised}>
              Raised: ${Number(raisedFund).toLocaleString()}
            </Text>
            <Text style={styles.target}>
              Target: ${Number(targetFund).toLocaleString()}
            </Text>
          </View>

          {/* Progress Bar */}
          <View style={styles.progressBar}>
            <View
              style={[styles.progress, { width: `${targetReachedPercent}%` }]}
            />
          </View>
          <Text style={styles.progressLabel}>
            {targetReachedPercent}% target reached
          </Text>

          {/* About Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.sectionDescription}>
              Explore the full-day schedule of the GTA 1st World Mega Convention
              2025 on December 27 & 28 in Hyderabad. From keynote sessions and
              business summits to cultural shows, musical nights, and gala
              dinners, discover two days of celebration, networking, and global
              Telangana unity.
            </Text>
            <Text style={styles.sectionText}>
              {description ?? "Details about this campaign will appear here."}
            </Text>
          </View>

          {/* Fund Updates */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Fund Details</Text>
            <View style={styles.update}>
              <Text style={styles.updateTitle}>Update 1</Text>
              <Text style={styles.updateTime}>3 days ago</Text>
              <Text style={styles.updateText}>Conducting Scholarship test</Text>
            </View>
            <View style={styles.update}>
              <Text style={styles.updateTitle}>Update 2</Text>
              <Text style={styles.updateTime}>2 days ago</Text>
              <Text style={styles.updateText}>Conducting skill test</Text>
            </View>
            {/* You can map more updates here */}
          </View>

          <View style={{ height: verticalScale(90) }} />
        </View>
      </ScrollView>

      {/* Donate Button */}
      <TouchableOpacity
        style={styles.donateBtn}
        activeOpacity={0.9}
        onPress={() => {
          // Replace with your donation flow
          alert("Donation flow coming soon!");
        }}
      >
        <Text style={styles.donateText}>Donate Now</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#fff" },
  container: { paddingBottom: 24 },
  image: {
    width: width - horizontalScale(32),
    height: verticalScale(180),
    marginHorizontal: horizontalScale(16),
    marginTop: verticalScale(16),
    borderRadius: moderateScale(12),
  },
  content: {
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(12),
  },
  name: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    color: "#1C1B1F",
    marginBottom: verticalScale(8),
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(8),
  },
  tag: {
    backgroundColor: "#fff",
    paddingHorizontal: horizontalScale(8),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(18),
    borderWidth: 1,
    borderColor: "#eee",
  },
  tagText: { color: "#EA2934", fontWeight: "600" },
  time: { flexDirection: "row", alignItems: "center" },
  daysText: {
    marginLeft: horizontalScale(6),
    color: "#FFB803",
    fontWeight: "600",
  },
  fundsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: verticalScale(8),
  },
  raised: { color: "#333", fontWeight: "600" },
  target: { color: "#999", fontWeight: "600" },
  progressBar: {
    height: verticalScale(8),
    backgroundColor: "#eee",
    borderRadius: moderateScale(6),
    overflow: "hidden",
    marginTop: verticalScale(6),
  },
  progress: { height: "100%", backgroundColor: "#EA2934" },
  progressLabel: {
    color: "#EA2934",
    marginTop: verticalScale(8),
    fontWeight: "600",
  },
  section: { marginTop: verticalScale(14) },
  sectionTitle: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    marginBottom: verticalScale(8),
  },
  sectionText: { color: "#666", lineHeight: 20 },
  update: {
    backgroundColor: "#f7f7f7",
    padding: moderateScale(10),
    borderRadius: moderateScale(8),
    marginBottom: verticalScale(8),
  },
  updateTitle: { fontWeight: "700" },
  updateTime: { color: "#999", fontSize: moderateScale(12) },
  updateText: { color: "#666" },
  donateBtn: {
    position: "absolute",
    left: horizontalScale(16),
    right: horizontalScale(16),
    bottom: verticalScale(18),
    backgroundColor: "#EA2934",
    borderRadius: moderateScale(10),
    paddingVertical: verticalScale(14),
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
  },
  donateText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: moderateScale(16),
  },
  empty: { flex: 1, alignItems: "center", justifyContent: "center" },
  // Contributors section
  contributorsSection: {
    marginTop: verticalScale(20),
    marginBottom: verticalScale(10),
  },
  contributorsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  avatarsRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: moderateScale(38),
    height: moderateScale(38),
    borderRadius: moderateScale(19),
    marginRight: horizontalScale(8),
  },
  initialAvatar: {
    backgroundColor: "#6B5AED",
    justifyContent: "center",
    alignItems: "center",
  },
  initialText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: moderateScale(14),
  },
  moreContributors: {
    backgroundColor: "#FCEAEA",
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(20),
  },
  moreText: {
    color: "#EA2934",
    fontWeight: "700",
    fontSize: moderateScale(13),
  },
  viewAllRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  viewAllText: {
    color: "#000",
    fontWeight: "600",
    marginRight: horizontalScale(4),
    fontSize: moderateScale(14),
  },
  sectionDescription: {
    color: "#666",
    lineHeight: 20,
    marginBottom: verticalScale(8),
  },
});
