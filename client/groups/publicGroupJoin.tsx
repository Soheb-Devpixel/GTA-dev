import React, { useEffect, useState } from "react";
import { View, ScrollView, StyleSheet, Alert } from "react-native";
import GroupHeader from "@components/ui/groupHeader";
import PublicGroupInfo from "@components/ui/publicGroupJoinInfo";
import PrimaryButton from "@components/ui/primaryButton";
import Spinner from "@components/ui/spinner";
import LoginPromptModal from "@components/ui/LoginPromptModal";
import { verticalScale, horizontalScale } from "@/theme/Metrics";
import { useRouter } from "expo-router";
import { fetchGroupDetailsById, joinPublicGroup } from "@/services/groupServices";
import { useAuth } from "@/contexts/AuthContext";
import JoinStatusModal from "@components/ui/JoinStatusModal";

export default function PublicGroupJoin({ groupId }: { groupId: string }) {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [groupData, setGroupData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [joining, setJoining] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // ✅ Fetch group info
  useEffect(() => {
    const loadGroup = async () => {
      try {
        if (!groupId) return;
        const data = await fetchGroupDetailsById(groupId);
        setGroupData(data);
      } catch (error) {
        console.error("❌ Error loading group:", error);
      } finally {
        setLoading(false);
      }
    };
    loadGroup();
  }, [groupId]);

  // ✅ Show spinner while loading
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

  // ✅ When Join button is pressed
  // const handleJoinPress = async () => {
  //   if (!user) {
  //     setShowLoginModal(true);
  //     return;
  //   }

  //   try {
  //     setJoining(true);
  //     // 🚀 Call backend to insert join record
  //     const response = await joinPublicGroup(user.uid, groupId);

  //     if (response.success) {
  //       Alert.alert("✅ Success", "You have successfully joined the group!");
  //       // ✅ Redirect only after successful insert
  //       router.replace({
  //         pathname: "../group_screens/[group]",
  //         params: { groupId },
  //       });
  //     } else {
  //       Alert.alert("Error", response.message || "Failed to join group");
  //     }
  //   } catch (error) {
  //     console.error("❌ Error joining group:", error);
  //     Alert.alert("Error", "Something went wrong. Please try again later.");
  //   } finally {
  //     setJoining(false);
  //   }
  // };
  const handleJoinPress = async () => {
  if (!user) {
    setShowLoginModal(true);
    return;
  }

  try {
    setJoining(true);
    const response = await joinPublicGroup(user.uid, groupId);

    if (response.success) {
      // ✅ show success modal instead of alert
      setShowModal(true);
    } else {
      Alert.alert("Error", response.message || "Failed to join group");
    }
  } catch (error) {
    console.error("❌ Error joining group:", error);
    Alert.alert("Error", "Something went wrong. Please try again later.");
  } finally {
    setJoining(false);
  }
};


  return (
    <View style={styles.container}>
      <GroupHeader name={groupName} type={visibility} image={groupImageUrl} showMenu={false} showFavorite={false}/>

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={{ paddingBottom: verticalScale(120) }}
        showsVerticalScrollIndicator={false}
      >
        <PublicGroupInfo description={description} rules={rules} />
      </ScrollView>

      <View style={styles.fixedButtonContainer}>
        <PrimaryButton
          label={
            joining
              ? "Joining..."
              : joinPolicy === "open"
              ? "Join Group"
              : "Request to Join"
          }
          onPress={handleJoinPress}
          // disabled={joining}
        />
      </View>

      {/* ✅ Login Modal */}
      <LoginPromptModal
        visible={showLoginModal}
        onClose={() => setShowLoginModal(false)}
      />
      <JoinStatusModal
        visible={showModal}
        type="joined"  // ✅ uses the Welcome! variant
        groupName={groupData?.groupName}
        onClose={() => {
          setShowModal(false);
          router.replace({
          pathname: "../group_screens/[group]",
          params: { groupId },
          });
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  scrollArea: {
    flex: 1,
    paddingHorizontal: horizontalScale(0),
  },
  fixedButtonContainer: {
    position: "absolute",
    bottom: verticalScale(24),
    left: horizontalScale(16),
    right: horizontalScale(16),
    backgroundColor: "#FFF",
  },
  spinnerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFF",
  },
});
