import React, { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
  Alert,
} from "react-native";
import {
  moderateScale,
  verticalScale,
  horizontalScale,
} from "../../theme/Metrics";
import { Ionicons } from "@expo/vector-icons";
import { fetchCharityById } from "@/services/charityServices"; // ✅ Use existing API service

const { width } = Dimensions.get("window");

export default function CampaignDetail() {
  const { id, event } = useLocalSearchParams(); // can come from Explore or Saved
  const router = useRouter();
  const [campaign, setCampaign] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch campaign details by ID
  useEffect(() => {
    const loadCampaign = async () => {
      try {
        if (id) {
          const res = await fetchCharityById(id as string);
          setCampaign(res);
        } else if (event) {
          setCampaign(JSON.parse(event as string));
        } else {
          setCampaign(null);
        }
      } catch (error: any) {
        console.error("❌ Error loading campaign details:", error.message);
        Alert.alert("Error", "Failed to load campaign details.");
      } finally {
        setLoading(false);
      }
    };
    loadCampaign();
  }, [id, event]);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color="#EA2934" />
        <Text style={styles.loaderText}>Loading campaign details...</Text>
      </View>
    );
  }

  if (!campaign) {
    return (
      <View style={styles.empty}>
        <Text>No campaign data found.</Text>
      </View>
    );
  }

  // ✅ Extract details safely
  const {
    coverImageUrl,
    name,
    campaignType,
    raisedAmount = 0,
    goalAmount = 0,
    endDate,
    description,
    fundAllocations = [],
  } = campaign;

  const targetReachedPercent = Math.round(
    (Number(raisedAmount || 0) / Number(goalAmount || 1)) * 100
  );

  const getDaysLeft = (date: any) => {
    try {
      const end = date?._seconds
        ? date._seconds * 1000
        : new Date(date).getTime();
      const diff = end - Date.now();
      return diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 0;
    } catch {
      return 0;
    }
  };

  const daysLeft = getDaysLeft(endDate);

  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Campaign Image */}
        <Image
          source={{ uri: coverImageUrl }}
          style={styles.image}
          resizeMode="cover"
        />

        <View style={styles.content}>
          {/* Campaign Name */}
          <Text style={styles.name}>{name}</Text>

          {/* Contributors Section */}
          <View style={styles.contributorsSection}>
            <View style={styles.contributorsHeader}>
              <Text style={styles.sectionTitle}>Contributors</Text>
              <TouchableOpacity
                style={styles.viewAllRow}
                onPress={() => Alert.alert("Contributors", "Feature coming soon")}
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
              <Image
                source={{ uri: "https://randomuser.me/api/portraits/men/1.jpg" }}
                style={styles.avatar}
              />
              <Image
                source={{ uri: "https://randomuser.me/api/portraits/women/2.jpg" }}
                style={styles.avatar}
              />
              <Image
                source={{ uri: "https://randomuser.me/api/portraits/men/3.jpg" }}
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
              <Text style={styles.tagText}>{campaignType || "General"}</Text>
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
              Raised: ₹{Number(raisedAmount).toLocaleString("en-IN")}
            </Text>
            <Text style={styles.target}>
              Target: ₹{Number(goalAmount).toLocaleString("en-IN")}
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
              {description ||
                "Details about this campaign will appear here soon."}
            </Text>
          </View>

          {/* 🧾 Fund Updates */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Fund Updates</Text>

            {fundAllocations.length > 0 ? (
              fundAllocations.map((update: any, i: number) => (
                <View key={i} style={styles.update}>
                  <Text style={styles.updateTitle}>{update.Title}</Text>
                  <Text style={styles.updateTime}>
                    {new Date(
                      update.spendDate?._seconds
                        ? update.spendDate._seconds * 1000
                        : update.spendDate
                    ).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </Text>
                  <Text style={styles.updateText}>
                    {update.message || "No update message provided."}
                  </Text>
                </View>
              ))
            ) : (
              <Text style={styles.sectionDescription}>
                No fund updates available yet.
              </Text>
            )}
          </View>

          <View style={{ height: verticalScale(90) }} />
        </View>
      </ScrollView>

      {/* Donate Button */}
      <TouchableOpacity
        style={styles.donateBtn}
        activeOpacity={0.9}
        onPress={() => Alert.alert("Donate", "Donation flow coming soon!")}
      >
        <Text style={styles.donateText}>Donate Now</Text>
      </TouchableOpacity>
    </View>
  );
}


// 🎨 Styles (same as before)
const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#fff" },
  container: { paddingBottom: 24 },
  loaderContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loaderText: { color: "#555", marginTop: 10 },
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
  tag: {
    backgroundColor: "#fff",
    paddingHorizontal: horizontalScale(8),
    paddingVertical: verticalScale(4),
    borderRadius: moderateScale(18),
    borderWidth: 1,
    borderColor: "#eee",
  },
  tagText: { color: "#EA2934", fontWeight: "600" },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(8),
  },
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
  sectionDescription: { color: "#666", lineHeight: 20 },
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
  avatarsRow: { flexDirection: "row", alignItems: "center" },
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
  initialText: { color: "#fff", fontWeight: "700", fontSize: moderateScale(14) },
  moreContributors: {
    backgroundColor: "#FCEAEA",
    paddingHorizontal: horizontalScale(10),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(20),
  },
  moreText: { color: "#EA2934", fontWeight: "700", fontSize: moderateScale(13) },
  viewAllRow: { flexDirection: "row", alignItems: "center" },
  viewAllText: {
    color: "#000",
    fontWeight: "600",
    marginRight: horizontalScale(4),
    fontSize: moderateScale(14),
  },
});
