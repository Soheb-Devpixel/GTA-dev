import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import { useAuth } from "@/contexts/AuthContext";
import { leaveGroup, fetchGroupDetailsByIdSmall } from "@/services/groupServices";
import { useRouter } from "expo-router";

export default function MoreOptionsDropDownMenu({
  groupId,
  onClose,
}: {
  groupId: string;
  onClose?: () => void;
}) {
  const { user } = useAuth();
  const router = useRouter();
  const [groupData, setGroupData] = useState<any>(null);
  const [showInfo, setShowInfo] = useState(false);
  const [showLeaveModal, setShowLeaveModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    const loadGroup = async () => {
      try {
        setFetching(true);
        if (!groupId) return;
        const data = await fetchGroupDetailsByIdSmall(groupId);
        setGroupData(data);
      } catch (err) {
        console.error("❌ Error fetching group details:", err);
      } finally {
        setFetching(false);
      }
    };
    loadGroup();
  }, [groupId]);

  const handleConfirmLeave = async () => {
    try {
      if (!user?.uid || !groupId) return;
      setLoading(true);
      const res = await leaveGroup(user.uid, groupId);
      if (res.success) {
        setShowLeaveModal(false);
        router.back(); // ✅ Go back instead of groups
      }
    } catch (err) {
      console.error("❌ Leave group error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <View style={[styles.dropdownContainer, { alignItems: "center" }]}>
        <ActivityIndicator color="#EA2934" size="small" />
      </View>
    );
  }

  return (
    <>
      {/* 🔹 Overlay background with soft gray blur */}
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.dropdownWrapper} onPress={(e) => e.stopPropagation()}>
          {/* ❌ Small Close Button floating on top-right */}
          <TouchableOpacity style={styles.closeIcon} onPress={onClose}>
            <Ionicons name="close" size={moderateScale(18)} color="#171A1F" />
          </TouchableOpacity>

          {/* White floating dropdown card */}
          <View style={styles.dropdownContainer}>
            <TouchableOpacity
              style={styles.option}
              activeOpacity={0.7}
              onPress={() => {
                setShowInfo(true);
                
              }}
            >
              <Ionicons
                name="information-circle-outline"
                size={moderateScale(18)}
                color="#171A1F"
              />
              <Text style={styles.infoText}>Group Info</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.option, { borderTopWidth: 1, borderTopColor: "#E0E0E0" }]}
              activeOpacity={0.7}
              onPress={() => {
                setShowLeaveModal(true);
              }}
            >
              <Ionicons
                name="log-out-outline"
                size={moderateScale(18)}
                color="#EA2934"
              />
              <Text style={styles.leaveText}>Leave Group</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>

      {/* 🔻 Group Info Modal */}
      <Modal visible={showInfo} transparent animationType="slide">
        <Pressable style={styles.modalOverlay} onPress={() => setShowInfo(false)}>
          <Pressable style={styles.bottomModalCard} onPress={(e) => e.stopPropagation()}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Group Description</Text>
              <TouchableOpacity onPress={() => setShowInfo(false)}>
                <Ionicons name="close" size={moderateScale(22)} color="#000" />
              </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={styles.groupName}>{groupData?.groupName}</Text>

              <Text style={styles.sectionTitle}>Description</Text>
              <Text style={styles.sectionText}>
                {groupData?.description || "No description available."}
              </Text>

              <Text style={[styles.sectionTitle, { marginTop: verticalScale(16) }]}>
                Rules
              </Text>

              {groupData?.rules?.length ? (
                groupData.rules.map((rule: string, index: number) => (
                  <Text key={index} style={styles.ruleText}>
                    • {rule.replace(/^"|"$/g, "")}
                  </Text>
                ))
              ) : (
                <Text style={styles.sectionText}>No rules listed.</Text>
              )}
            </ScrollView>
          </Pressable>
        </Pressable>
      </Modal>

      {/* ❗ Leave Group Confirmation Modal */}
      <Modal visible={showLeaveModal} transparent animationType="fade">
        <Pressable style={styles.centerOverlay} onPress={() => setShowLeaveModal(false)}>
          <Pressable style={styles.leaveModalCard} onPress={(e) => e.stopPropagation()}>
            <View style={styles.leaveHeader}>
              <Text style={styles.leaveTitle}>Leaving Group</Text>
              <TouchableOpacity onPress={() => setShowLeaveModal(false)}>
                <Ionicons name="close" size={moderateScale(22)} color="#000" />
              </TouchableOpacity>
            </View>

            <Text style={styles.leaveMessage}>
              Are you sure you want to leave{" "}
              <Text style={{ color: "#EA2934", fontWeight: "600" }}>
                {groupData?.groupName || "this"}
              </Text>{" "}
              Group?
            </Text>

            <TouchableOpacity
              style={styles.leaveButton}
              disabled={loading}
              onPress={handleConfirmLeave}
            >
              <Text style={styles.leaveButtonText}>
                {loading ? "Leaving..." : "Leave Group"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.cancelButton}
              onPress={() => setShowLeaveModal(false)}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  // ===== Overlay background =====
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(240, 240, 240, 0.5)", // subtle gray tint like screenshot
    justifyContent: "flex-start",
    alignItems: "flex-end",
    paddingTop: verticalScale(80),
    paddingRight: horizontalScale(18),
    zIndex: 999,
  },
  dropdownWrapper: {
    position: "relative",
  },
  dropdownContainer: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    paddingVertical: verticalScale(8),
    paddingHorizontal: horizontalScale(14),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 5,
    width: horizontalScale(180),
    height:verticalScale(100),
  },
  closeIcon: {
    position: "absolute",
    top: verticalScale(-24),
    right: horizontalScale(-6),
    backgroundColor: "#FFF",
    borderRadius: 50,
    padding: 4,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(8),
    paddingVertical: verticalScale(8),
  },
  infoText: {
    fontSize: moderateScale(16),
    color: "#171A1F",
    fontWeight: "500",
  },
  leaveText: {
    fontSize: moderateScale(16),
    color: "#EA2934",
    fontWeight: "600",
  },

  // ===== Group Info Modal =====
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  bottomModalCard: {
    backgroundColor: "#FFF",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: horizontalScale(20),
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(8),
  },
  modalTitle: {
    fontSize: moderateScale(18),
    fontWeight: "700",
    color: "#171A1F",
    textAlign: "center",
    flex: 1,
  },
  groupName: {
    fontSize: moderateScale(20),
    fontWeight: "700",
    color: "#1A1A1A",
    marginBottom: verticalScale(8),
    textAlign: "center",
  },
  sectionTitle: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#171A1F",
    marginBottom: verticalScale(4),
  },
  sectionText: {
    fontSize: moderateScale(14),
    color: "#4A4A4A",
    lineHeight: 22,
  },
  ruleText: {
    fontSize: moderateScale(14),
    color: "#4A4A4A",
    marginBottom: verticalScale(4),
  },

  // ===== Leave Group Modal =====
  centerOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: horizontalScale(20),
  },
  leaveModalCard: {
    width: "100%",
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: horizontalScale(20),
    alignItems: "center",
  },
  leaveHeader: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: verticalScale(12),
  },
  leaveTitle: {
    fontSize: moderateScale(18),
    fontWeight: "700",
    color: "#171A1F",
    flex: 1,
    textAlign: "center",
  },
  leaveMessage: {
    fontSize: moderateScale(15),
    color: "#373737",
    textAlign: "center",
    marginBottom: verticalScale(16),
  },
  leaveButton: {
    backgroundColor: "#EA2934",
    borderRadius: 12,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: verticalScale(12),
    marginBottom: verticalScale(8),
  },
  leaveButtonText: {
    color: "#FFF",
    fontSize: moderateScale(16),
    fontWeight: "600",
  },
  cancelButton: {
    width: "100%",
    alignItems: "center",
  },
  cancelText: {
    color: "#171A1F",
    fontSize: moderateScale(15),
    fontWeight: "500",
  },
});
