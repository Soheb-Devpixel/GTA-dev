import React from "react";
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../../../theme/Metrics";


interface Comment {
  id: string;
  name: string;
  comment: string;
  profileImage?: string;
}

interface PostCommentsModalProps {
  visible: boolean;
  comments: Comment[];
  count: number;
  onClose: () => void;
}

export default function PostCommentsModal({
  visible,
  comments,
  count,
  onClose,
}: PostCommentsModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Comments ({count})</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={moderateScale(22)} color="#000" />
            </TouchableOpacity>
          </View>

          {/* Divider */}
          <View style={styles.divider} />

          {/* Comment List */}
          <FlatList
            data={comments}
            keyExtractor={(item) => item.id}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => (
              <View style={styles.commentRow}>
                {item.profileImage ? (
                  <Image
                    source={{ uri: item.profileImage }}
                    style={styles.commentAvatar}
                  />
                ) : (
                  <View style={styles.defaultAvatar}>
                    <Ionicons
                      name="person"
                      size={moderateScale(20)}
                      color="#fff"
                    />
                  </View>
                )}
                <View style={styles.commentContent}>
                  <Text style={styles.commentAuthor}>{item.name}</Text>
                  <Text style={styles.commentText}>{item.comment}</Text>
                </View>
              </View>
            )}
          />
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(12),
    paddingBottom: verticalScale(30),
    maxHeight: "75%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(8),
  },
  headerTitle: {
    fontSize: moderateScale(16),
    fontWeight: "600",
    color: "#000",
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E5E5",
    marginBottom: verticalScale(10),
  },
  commentRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: verticalScale(10),
  },
  commentAvatar: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    marginRight: horizontalScale(10),
  },
  defaultAvatar: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    backgroundColor: "rgba(105,159,216,1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: horizontalScale(10),
  },
  commentContent: {
    flex: 1,
  },
  commentAuthor: {
    fontWeight: "600",
    fontSize: moderateScale(13),
    color: "#333",
  },
  commentText: {
    fontSize: moderateScale(13),
    color: "#555",
    marginTop: verticalScale(2),
  },
});
