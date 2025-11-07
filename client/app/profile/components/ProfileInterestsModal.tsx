import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";

interface Props {
  isModalVisible: boolean;
  setIsModalVisible: (v: boolean) => void;
  availableInterests: string[];
  selectedInterests: string[];
  toggleInterest: (v: string) => void;
  saveInterests: () => void;
}

export default function ProfileInterestsModal({
  isModalVisible,
  setIsModalVisible,
  availableInterests,
  selectedInterests,
  toggleInterest,
  saveInterests,
}: Props) {
  return (
    <Modal
      visible={isModalVisible}
      animationType="slide"
      transparent
      onRequestClose={() => setIsModalVisible(false)}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Select Your Interests</Text>
            <TouchableOpacity onPress={() => setIsModalVisible(false)}>
              <Ionicons name="close" size={moderateScale(22)} color="#000" />
            </TouchableOpacity>
          </View>

          <Text style={styles.modalSubTitle}>Selected</Text>
          {selectedInterests.length > 0 ? (
            <View style={styles.tagsRow}>
              {selectedInterests.map((tag, i) => (
                <Text key={i} style={styles.tag}>
                  {tag}
                </Text>
              ))}
            </View>
          ) : (
            <Text style={styles.noInterest}>No interests added</Text>
          )}

          <Text style={[styles.modalSubTitle, { marginTop: verticalScale(12) }]}>
            Options
          </Text>

          <View style={styles.tagsRow}>
            {availableInterests.map((option, i) => {
              const isSelected = selectedInterests.includes(option);
              return (
                <TouchableOpacity
                  key={i}
                  onPress={() => toggleInterest(option)}
                  style={[
                    styles.optionTagBox,
                    isSelected && styles.optionTagBoxActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionTextBox,
                      isSelected && styles.optionTextBoxActive,
                    ]}
                  >
                    {option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity style={styles.saveButtonModal} onPress={saveInterests}>
            <Text style={styles.saveButtonText}>Save Changes</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0,0,0,0.6)",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    paddingHorizontal: horizontalScale(20),
    paddingVertical: verticalScale(20),
    maxHeight: "80%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(10),
  },
  modalTitle: {
    fontSize: moderateScale(16),
    fontWeight: "700",
    color: "#000",
  },
  modalSubTitle: {
    fontSize: moderateScale(14),
    fontWeight: "600",
    color: "#555",
    marginTop: verticalScale(8),
  },
  tagsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: horizontalScale(8),
    marginTop: verticalScale(8),
  },
  tag: {
    backgroundColor: "#FFEBEE",
    color: "#E53935",
    paddingHorizontal: horizontalScale(12),
    paddingVertical: verticalScale(6),
    borderRadius: moderateScale(16),
    fontSize: moderateScale(13),
    fontWeight: "500",
  },
  noInterest: {
    fontSize: moderateScale(13),
    color: "#888",
    marginTop: verticalScale(4),
  },
  optionTagBox: {
    backgroundColor: "#FDEBEB",
    borderRadius: moderateScale(8),
    borderWidth: 1,
    borderColor: "#FDEBEB",
    paddingHorizontal: horizontalScale(14),
    paddingVertical: verticalScale(10),
    marginRight: horizontalScale(8),
    marginBottom: verticalScale(8),
  },
  optionTagBoxActive: {
    backgroundColor: "#D10000",
    borderColor: "#D10000",
  },
  optionTextBox: {
    color: "#D10000",
    fontSize: moderateScale(13),
    fontWeight: "500",
  },
  optionTextBoxActive: {
    color: "#fff",
  },
  saveButtonModal: {
    backgroundColor: "#D10000",
    marginTop: verticalScale(16),
    borderRadius: moderateScale(12),
    paddingVertical: verticalScale(14),
    alignItems: "center",
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: moderateScale(16),
  },
});
