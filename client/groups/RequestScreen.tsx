import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import Spinner from "@/components/ui/spinner";
import TrackProgressList from "./TrackProgressList";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import {
  fetchRequestedGroups,
  RequestedGroupsResponse,
} from "@/services/userGroups";

export default function RequestsScreen() {
  const [activeTab, setActiveTab] = useState<"Pending" | "Accepted" | "Rejected">(
    "Pending"
  );
  const [data, setData] = useState<RequestedGroupsResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRequests = async () => {
      try {
        console.log("🔄 Fetching requested groups...");
        const res = await fetchRequestedGroups("user1"); // Replace with dynamic userId
        setData(res);
        console.log("✅ Requested groups fetched:", res);
      } catch (err) {
        console.error("❌ Error fetching requested groups:", err);
      } finally {
        setLoading(false);
      }
    };
    loadRequests();
  }, []);

  if (loading) return <Spinner fullScreen />;

  // ✅ Extract categories safely
  const pendingGroups = data?.requestedGroups?.pending || [];
  const acceptedGroups = data?.requestedGroups?.accepted || [];
  const rejectedGroups = data?.requestedGroups?.rejected || [];

  // ✅ Helper to map backend data into TrackProgressList-friendly structure
  const mapGroups = (groups: any[]) =>
    groups.map((g) => ({
      id: g.groupId,
      name: g.groupName,
      imageUrl: g.groupImageUrl,
      type: "public" as const, // you can extend later if needed
    }));

  const renderTabContent = () => {
    switch (activeTab) {
      case "Pending":
        return (
          <TrackProgressList
            data={mapGroups(pendingGroups)}
            
          />
        );
      case "Accepted":
        return (
          <TrackProgressList
            data={mapGroups(acceptedGroups)}
          
          />
        );
      case "Rejected":
        return (
          <TrackProgressList
            data={mapGroups(rejectedGroups)}
            
          />
        );
    }
  };

  return (
    <View style={styles.container}>
      {/* Tabs */}
      <View style={styles.tabRow}>
        {["Pending", "Accepted", "Rejected"].map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => setActiveTab(tab as any)}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
          >
            <Text
              style={[
                styles.tabText,
                activeTab === tab && styles.activeTabText,
              ]}
            >
              {tab}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Tab Content */}
      <ScrollView style={{ flex: 1 }}>{renderTabContent()}</ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  tabRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#F5F5F5",
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(8),
    marginHorizontal: horizontalScale(16),
    marginTop: verticalScale(10),
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: verticalScale(8),
    borderRadius: moderateScale(6),
    marginHorizontal: horizontalScale(4),
  },
  activeTab: {
    backgroundColor: "#EA2934",
  },
  tabText: {
    color: "#555",
    fontSize: moderateScale(14),
    fontWeight: "600",
  },
  activeTabText: {
    color: "#fff",
  },
});
