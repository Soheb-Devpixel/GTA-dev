import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import GroupHeader from "@components/ui/groupHeader";
import PrimaryButton from "@components/ui/primaryButton";
import Spinner from "@components/ui/spinner";
import {
  verticalScale,
  horizontalScale,
  moderateScale,
} from "@/theme/Metrics";
import { requestToJoinGroup, fetchGroupDetailsById } from "@/services/groupServices";
import { useAuth } from "@/contexts/AuthContext";
import JoinStatusModal from "@components/ui/JoinStatusModal"; // ✅ import


export default function RequestToJoinForm() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const rawGroupId = params.groupId;
  const groupIdParam = Array.isArray(rawGroupId) ? rawGroupId[0] : rawGroupId;
  const { user } = useAuth();

  const [groupData, setGroupData] = useState<any>(null);
  const [reason, setReason] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // ✅ Fetch group info
  useEffect(() => {
    const loadGroup = async () => {
      try {
        if (!groupIdParam) return;
        const data = await fetchGroupDetailsById(groupIdParam);
        setGroupData(data);
      } catch (error) {
        console.error("❌ Error fetching group details:", error);
      } finally {
        setLoading(false);
      }
    };
    loadGroup();
  }, [groupIdParam]);

  // const handleSubmit = async () => {
  //   if (!user) {
  //     Alert.alert("Login required", "Please log in to send a join request.");
  //     return;
  //   }
  //   if (!reason.trim()) {
  //     Alert.alert("Missing info", "Please tell us why you’d like to join.");
  //     return;
  //   }
  //   if (!agreed) {
  //     Alert.alert("Agreement required", "You must agree to the Rules & Terms.");
  //     return;
  //   }

  //   try {
  //     setSubmitting(true);
  //     await requestToJoinGroup(user.uid, groupIdParam, { reason });
  //     router.replace("/groups");
  //   } catch (error) {
  //     console.error("❌ Error submitting join request:", error);
  //     Alert.alert("Error", "Failed to submit join request. Try again later.");
  //   } finally {
  //     setSubmitting(false);
  //   }
  // };

// ...
const [showModal, setShowModal] = useState(false); // 👈 add state

const handleSubmit = async () => {
  if (!user) {
    Alert.alert("Login required", "Please log in to send a join request.");
    return;
  }

  if (!reason.trim()) {
    Alert.alert("Missing info", "Please enter your reason for joining.");
    return;
  }

  try {
    setSubmitting(true);
    await requestToJoinGroup(user.uid, groupIdParam, { reason });

    // ✅ show modal before going back
    setShowModal(true);
  } catch (error) {
    console.error("❌ Error submitting join request:", error);
    Alert.alert("Error", "Failed to submit join request. Try again later.");
  } finally {
    setSubmitting(false);
  }
};

  if (loading) {
    return (
      <View style={styles.spinnerContainer}>
        <Spinner />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* ✅ Header */}
      {groupData && (
        <GroupHeader
          name={groupData.groupName}
          type={groupData.visibility}
          image={groupData.groupImageUrl}
          showMenu={false}
          showFavorite={false}
          groupId={groupData.groupId}
        />
      )}

      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={{ paddingBottom: verticalScale(140) }}
        showsVerticalScrollIndicator={false}
      >
        {/* Title */}
        <Text style={styles.header}>Join Request Form</Text>
        <Text style={styles.subHeader}>
          Your request will be reviewed by the group admin.
        </Text>

        {/* Input */}
        <Text style={styles.label}>
          Tell us why you’d like to join this group
        </Text>
        <View style={styles.textBoxWrapper}>
          <TextInput
            style={styles.textArea}
            multiline
            maxLength={1000}
            value={reason}
            onChangeText={setReason}
            placeholder="Body*"
            placeholderTextColor="#8E8E93"
          />
          <Text style={styles.wordCount}>
            {reason.length} of 200 words
          </Text>
        </View>

        {/* Checkbox Section */}
        <View style={styles.checkboxContainer}>
          <Checkbox
            value={agreed}
            onValueChange={setAgreed}
            color={agreed ? "#EA2934" : undefined}
            style={styles.checkbox}
          />
          <Text style={styles.checkboxText}>
            I Agree To Abide By This Group’s{" "}
            <Text style={styles.linkText}>Rules & Terms</Text>
          </Text>
        </View>
      </ScrollView>

      {/* Fixed Submit Button */}
      <View style={styles.fixedButtonContainer}>
        <PrimaryButton
          label={
            submitting ? "Sending Request..." : "Send Request"
          }
          onPress={handleSubmit}
          disabled={!reason.trim() || !agreed || submitting}
        />
      </View>
      <JoinStatusModal
        visible={showModal}
        type="request"
        groupName={groupData?.groupName}
        onClose={() => {
          setShowModal(false);
          router.replace("/groups"); // navigate back after closing modal
        }}
      />
    </View>
  );
}

// Add a small local Checkbox component to replace expo-checkbox
const Checkbox: React.FC<{
  value: boolean;
  onValueChange: (v: boolean) => void;
  color?: string;
  style?: any;
}> = ({ value, onValueChange, color, style }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onValueChange(!value)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: value }}
      style={[
        styles.checkbox,
        style,
        value ? { borderColor: color ?? "#EA2934" } : undefined,
      ]}
    >
      {value && <View style={[styles.checkboxInner, { backgroundColor: color ?? "#EA2934" }]} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollArea: {
    flex: 1,
    paddingHorizontal: horizontalScale(16),
  },
  header: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    color: "#000",
    marginTop: verticalScale(20),
    textTransform: "capitalize",
  },
  subHeader: {
    fontSize: moderateScale(14),
    color: "#6E6E73",
    marginTop: verticalScale(6),
    marginBottom: verticalScale(20),
  },
  label: {
    fontSize: moderateScale(15),
    fontWeight: "600",
    color: "#000",
    marginBottom: verticalScale(8),
  },
  textBoxWrapper: {
    borderWidth: 1,
    borderColor: "#DADADA",
    borderRadius: 16,
    padding: 12,
    backgroundColor: "#FFFFFF",
    marginBottom: verticalScale(16),
  },
  textArea: {
    minHeight: verticalScale(120),
    textAlignVertical: "top",
    fontSize: moderateScale(14),
    color: "#373737",
    fontWeight: "400",
    lineHeight: 24,
  },
  wordCount: {
    alignSelf: "flex-end",
    fontSize: moderateScale(12),
    color: "#8E8E93",
    marginTop: verticalScale(4),
  },
  checkboxContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(8),
  },
  checkbox: {
    width: 20,
    height: 20,
    borderColor: "#DADADA",
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxInner: {
    width: 12,
    height: 12,
    borderRadius: 2,
  },
  checkboxText: {
    flex: 1,
    fontSize: moderateScale(14),
    color: "#1A1A1A",
  },
  linkText: {
    color: "#007AFF",
    fontWeight: "600",
  },
  fixedButtonContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FFFFFF",
    paddingHorizontal: horizontalScale(16),
    paddingVertical: verticalScale(14),
    borderTopWidth: 1,
    borderTopColor: "#EFEFEF",
  },
  spinnerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
