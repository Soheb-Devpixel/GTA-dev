import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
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

export default function RequestToJoinForm() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const rawGroupId = params.groupId;
  const groupIdParam = Array.isArray(rawGroupId) ? rawGroupId[0] : rawGroupId;
  const { user } = useAuth();

  const [groupData, setGroupData] = useState<any>(null);
  const [reason, setReason] = useState("");
  const [contribution, setContribution] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // ✅ Fetch group info for header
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

      if (!groupIdParam) {
        Alert.alert("Missing group", "No group selected. Please go back.");
        setSubmitting(false);
        return;
      }

      const payload = {
        userId: user.uid,
        groupId: groupIdParam,
        reason,
        contribution,
      };

      await requestToJoinGroup(payload.userId, payload.groupId, {
        reason,
        contribution,
      });

      Alert.alert("✅ Success", "Your join request has been sent!");
      router.replace("/groups");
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
      {/* ✅ Group Header */}
      {groupData && (
        <GroupHeader
          name={groupData.groupName}
          type={groupData.visibility}
          image={groupData.groupImageUrl}
        />
      )}

      {/* ✅ Scrollable content */}
      <ScrollView
        style={styles.scrollArea}
        contentContainerStyle={{ paddingBottom: verticalScale(120) }}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.header}>Join Request Form</Text>
        <Text style={styles.subHeader}>
          Your request will be reviewed by the group admin.
        </Text>

        <Text style={styles.label}>Tell us why you’d like to join this group?</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          multiline
          numberOfLines={4}
          value={reason}
          onChangeText={setReason}
          placeholder="Write a few lines..."
        />

        <Text style={styles.label}>How can you contribute or benefit?</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          multiline
          numberOfLines={3}
          value={contribution}
          onChangeText={setContribution}
          placeholder="Optional"
        />
      </ScrollView>

      {/* ✅ Fixed bottom button */}
      <View style={styles.fixedButtonContainer}>
        <PrimaryButton
          label={submitting ? "Submitting..." : "Submit Request"}
          onPress={handleSubmit}
        //   disabled={submitting}
        />
      </View>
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
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(10),
  },
  header: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: verticalScale(4),
    marginTop: verticalScale(20),
  },
  subHeader: {
    fontSize: moderateScale(14),
    color: "#6E6E73",
    marginBottom: verticalScale(24),
  },
  label: {
    fontSize: moderateScale(15),
    fontWeight: "600",
    color: "#171A1F",
    marginBottom: verticalScale(6),
  },
  input: {
    borderWidth: 1,
    borderColor: "#DADADA",
    borderRadius: 10,
    paddingHorizontal: horizontalScale(12),
    paddingVertical: verticalScale(8),
    marginBottom: verticalScale(16),
    fontSize: moderateScale(15),
    textAlignVertical: "top",
  },
  textArea: {
    minHeight: verticalScale(80),
  },
  fixedButtonContainer: {
    position: "absolute",
    bottom: verticalScale(70),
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
