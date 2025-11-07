import React, { useEffect, useState } from "react";
import { View, ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import GroupHeader from "@components/ui/groupHeader";
import PublicGroupInfo from "@components/ui/publicGroupJoinInfo";
import PrimaryButton from "@components/ui/primaryButton";
import Spinner from "@components/ui/spinner";
import LoginPromptModal from "@components/ui/LoginPromptModal";
import { horizontalScale, verticalScale } from "@/theme/Metrics";
import { fetchGroupDetailsById } from "@/services/groupServices";
import { useRouter } from "expo-router";
import { useAuth } from "@/contexts/AuthContext";

export default function PrivateGroupJoin({ groupId }: { groupId: string }) {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [groupData, setGroupData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);

  // ✅ Fetch group data
  useEffect(() => {
    const loadGroup = async () => {
      try {
        if (!groupId) return;
        const data = await fetchGroupDetailsById(groupId);
        setGroupData(data);
      } catch (error) {
        console.error("❌ Error loading private group:", error);
      } finally {
        setLoading(false);
      }
    };
    loadGroup();
  }, [groupId]);

  // ✅ Show loading spinner
  if (loading || authLoading) {
    return (
      <View style={styles.spinnerContainer}>
        <Spinner />
      </View>
    );
  }

  // ✅ No group found
  if (!groupData) {
    return (
      <View style={styles.spinnerContainer}>
        <PrimaryButton label="Go Back" onPress={() => router.back()} />
      </View>
    );
  }

  const {
    groupName,
    visibility,
    joinPolicy,
    rules = [],
    groupImageUrl,
    description,
  } = groupData;

  // ✅ Handle "Request to Join" navigation
  const handleRequestPress = () => {
    if (!user) {
      // not logged in → show modal
      setShowLoginModal(true);
      return;
    }

    // ✅ logged in → go to request form screen
    router.push({
      pathname: "/group_screens/requestToJoinForm",
      params: { groupId },
    });
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={["bottom"]}>
      <View style={styles.page}>
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          <GroupHeader name={groupName} type={visibility} image={groupImageUrl} showMenu={false} showFavorite={false}/>

          {/* ✅ Description & Rules Section */}
          <PublicGroupInfo description={description} rules={rules} />
        </ScrollView>

        {/* ✅ Bottom Button */}
        <View style={styles.buttonContainer}>
          <PrimaryButton
            label={
              joinPolicy === "open" ? "Join Group" : "Request to Join"
            }
            onPress={handleRequestPress}
          />
        </View>

        {/* ✅ Login Modal */}
        <LoginPromptModal
          visible={showLoginModal}
          onClose={() => setShowLoginModal(false)}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
  },
  page: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollContainer: {
    paddingBottom: verticalScale(120),
  },
  buttonContainer: {
    padding: horizontalScale(16),
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: -2 },
    elevation: 3,
  },
  spinnerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF",
  },
});
