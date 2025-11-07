import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
} from "react-native";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface JoinStatusModalProps {
  visible: boolean;
  type?: "request" | "joined";
  groupName?: string;
  onClose: () => void;
}

export default function JoinStatusModal({
  visible,
  type = "request",
  groupName = "",
  onClose,
}: JoinStatusModalProps) {
  const title = type === "joined" ? "Welcome!" : "Request Received";
  const message =
    type === "joined"
      ? `You’re now part of ${groupName ? groupName : "the group"}.\nGlad to have you with us!`
      : "Your request has been sent. You’ll be notified once the admin reviews it.";

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.message}>{message}</Text>

          <TouchableOpacity style={styles.button} onPress={onClose}>
            <Text style={styles.buttonText}>Okay</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: horizontalScale(24),
  },
  modalContainer: {
    width: horizontalScale(370),
    backgroundColor: "#FFF",
    borderRadius: 16,
    paddingVertical: verticalScale(24),
    paddingHorizontal: horizontalScale(20),
    alignItems: "center",
    justifyContent: "center",
    gap: verticalScale(12),
    height: verticalScale(250),
  },
  title: {
    fontSize: moderateScale(24),
    fontWeight: "700",
    color: "#1A1A1A",
    textAlign: "center",
  },
  message: {
    fontSize: moderateScale(16),
    color: "#373737",
    textAlign: "center",
    lineHeight: 28,
    fontWeight: "500",
  },
  button: {
    marginTop: verticalScale(8),
    backgroundColor: "#EA2934",
    borderRadius: 12,
    paddingVertical: verticalScale(8),
    paddingHorizontal: horizontalScale(40),
    alignItems: "center",
    justifyContent: "center",
    width: horizontalScale(330),
    height: verticalScale(44),  
  },
  buttonText: {
    color: "#FFF",
    fontSize: moderateScale(16),
    fontWeight: "600",
  },
});
