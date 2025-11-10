import React, { useState } from "react";
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { MaterialIcons } from "@expo/vector-icons";
import { horizontalScale, verticalScale, moderateScale } from "@/theme/Metrics";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { createPost } from "@services/postServices";
import { useAuth } from "@/contexts/AuthContext";

type PostModalProps = {
  visible: boolean;
  onClose: () => void;
  onSubmit?: (data: {
    title: string;
    body: string;
    images: string[];
    attachments: string[];
  }) => void;
  groupName?: string;
  groupId: string;
};

export default function PostModal({
  visible,
  onClose,
  onSubmit,
  groupName = "Group Name",
  groupId,
}: PostModalProps) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [videos, setVideos] = useState<string[]>([]);
  const [attachments, setAttachments] = useState<string[]>([]);
  const [showPickerSheet, setShowPickerSheet] = useState(false);
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();
  const { user } = useAuth();

  const canPost = title.trim().length > 0 && body.trim().length > 0;

  // ✅ Main Post Handler
  const handlePost = async () => {
    if (!canPost) return;
    try {
      setLoading(true);

      const response = await createPost({
        title,
        description: body,
        postedBy: user?.uid || "guest",
        photos: images.map((uri) => ({ uri })),
        videos: videos.map((uri) => ({ uri })),
        attachments: attachments.map((uri) => ({ uri })),
        groupId,
      });

      if (response?.success) {
        setTitle("");
        setBody("");
        setImages([]);
        setVideos([]);
        setAttachments([]);
        onSubmit?.({ title, body, images, attachments });
        onClose();
      } else {
        Alert.alert("Error", response?.message || "Something went wrong");
      }
    } catch (err: any) {
      console.error("❌ Error creating post:", err);
      Alert.alert("Error", err.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Permission handling
  const requestPermissions = async () => {
    const { status: cameraStatus } =
      await ImagePicker.requestCameraPermissionsAsync();
    const { status: mediaStatus } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (cameraStatus !== "granted" || mediaStatus !== "granted") {
      Alert.alert("Permission required", "Please grant camera/media access.");
      return false;
    }
    return true;
  };

  // ✅ Pick media (image or video)
  const pickMedia = async (fromCamera = false) => {
    const hasPerm = await requestPermissions();
    if (!hasPerm) return;

    try {
      let result;
      if (fromCamera) {
        result = await ImagePicker.launchCameraAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.All,
          allowsEditing: true,
          quality: 0.8,
        });
      } else {
        result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.All,
          allowsMultipleSelection: true,
          selectionLimit: 5 - (images.length + videos.length),
          quality: 0.8,
        });
      }

      if (!result.canceled) {
        const newAssets = result.assets;
        const newImages = newAssets
          .filter((a) => a.type === "image")
          .map((a) => a.uri);
        const newVideos = newAssets
          .filter((a) => a.type === "video")
          .map((a) => a.uri);

        setImages((prev) => [...prev, ...newImages].slice(0, 5));
        setVideos((prev) => [...prev, ...newVideos].slice(0, 2)); // max 2 videos
      }
    } catch (err) {
      console.log("Media picking failed", err);
    }
  };

  const attachFile = async () => {
    Alert.alert("Attach File", "File picker coming soon (PDF, DOC, etc.)");
  };

  const openImageOptions = () => setShowPickerSheet(true);

  // ✅ Styles (unchanged)
  const styles = StyleSheet.create({
    header: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      paddingHorizontal: horizontalScale(16),
      paddingVertical: verticalScale(12),
      borderBottomWidth: 1,
      borderBottomColor: "#eee",
    },
    headerCenter: { alignItems: "center", flex: 1 },
    groupName: {
      fontSize: moderateScale(16),
      fontWeight: "600",
      color: "#8C8C8C",
    },
    headerTitle: {
      fontSize: moderateScale(20),
      color: "#111",
      marginTop: verticalScale(2),
      fontWeight: "700",
    },
    postBtn: {
      paddingHorizontal: horizontalScale(10),
      paddingVertical: verticalScale(6),
      borderRadius: 6,
      backgroundColor: "#EA2934",
    },
    postBtnDisabled: { backgroundColor: "#ddd" },
    postText: { color: "#fff", fontWeight: "600" },
    postTextDisabled: { color: "#999" },
    scroll: { padding: horizontalScale(16) },
    sectionTitle: {
      fontSize: moderateScale(20),
      fontWeight: "600",
      marginBottom: verticalScale(8),
    },
    required: { color: "#666", fontSize: moderateScale(16) },
    optional: { color: "#666", fontSize: moderateScale(16) },
    input: {
      borderWidth: 1,
      borderColor: "#CBCBCB",
      borderRadius: 8,
      paddingHorizontal: horizontalScale(12),
      paddingVertical: verticalScale(10),
      fontSize: moderateScale(14),
      backgroundColor: "#fff",
    },
    textarea: {
      height: verticalScale(100),
      textAlignVertical: "top",
      marginTop: verticalScale(8),
    },
    wordCount: {
      fontSize: moderateScale(12),
      color: "#888",
      textAlign: "right",
      marginBottom: verticalScale(12),
      paddingVertical: verticalScale(4),
    },
    mediaContainer: { marginTop: verticalScale(16) },
    mediaHeaderRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: verticalScale(6),
    },
    label: { fontWeight: "600", fontSize: moderateScale(14) },
    countLabel: { fontSize: moderateScale(12), color: "#888" },
    mediaGrid: { flexDirection: "row", flexWrap: "wrap", gap: horizontalScale(10) },
    imageWrapper: { position: "relative" },
    thumbnail: {
      width: horizontalScale(80),
      height: horizontalScale(80),
      borderRadius: 10,
    },
    removeBtn: {
      position: "absolute",
      top: 2,
      right: 2,
      backgroundColor: "rgba(0,0,0,0.6)",
      borderRadius: 10,
      padding: 2,
    },
    mediaBox: {
      width: horizontalScale(80),
      height: horizontalScale(80),
      borderWidth: 1,
      borderColor: "#ddd",
      borderRadius: 10,
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "#fafafa",
    },
    sheetBackdrop: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      top: 0,
      backgroundColor: "rgba(0,0,0,0.3)",
      justifyContent: "flex-end",
    },
    sheetGroup: {
      paddingHorizontal: horizontalScale(14),
      paddingBottom: insets.bottom + verticalScale(12),
    },
    sheet: {
      backgroundColor: "#fff",
      borderRadius: 16,
      overflow: "hidden",
      shadowColor: "#000",
      shadowOpacity: 0.15,
      shadowRadius: 6,
      elevation: 6,
    },
    sheetOption: {
      paddingVertical: verticalScale(16),
      alignItems: "center",
      borderBottomWidth: 1,
      borderBottomColor: "#eee",
    },
    lastOption: { borderBottomWidth: 0 },
    sheetText: { fontSize: moderateScale(17), color: "#007AFF", fontWeight: "500" },
    cancelWrapper: {
      marginTop: verticalScale(8),
      marginBottom: insets.bottom,
      backgroundColor: "#fff",
      borderRadius: 14,
      shadowColor: "#000",
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 4,
    },
    cancelOption: { paddingVertical: verticalScale(16), alignItems: "center" },
    cancelText: { color: "#EA2934", fontSize: moderateScale(17), fontWeight: "600" },
  });

  return (
    <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onClose}>
          <MaterialIcons name="close" size={26} color="#111" />
        </TouchableOpacity>

        <View style={styles.headerCenter}>
          <Text style={styles.groupName}>{groupName}</Text>
          <Text style={styles.headerTitle}>Write a post</Text>
        </View>

        <TouchableOpacity
          onPress={handlePost}
          disabled={!canPost || loading}
          style={[styles.postBtn, (!canPost || loading) && styles.postBtnDisabled]}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={[styles.postText, !canPost && styles.postTextDisabled]}>
              Post
            </Text>
          )}
        </TouchableOpacity>
      </View>

      {/* BODY (unchanged) */}
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        {/* Content */}
        <Text style={styles.sectionTitle}>
          Content <Text style={styles.required}>(Required)</Text>
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Title*"
          value={title}
          onChangeText={setTitle}
        />
        <Text style={styles.wordCount}>
          {title.trim().split(/\s+/).filter(Boolean).length} of 15 words
        </Text>

        <TextInput
          style={[styles.input, styles.textarea]}
          placeholder="Body*"
          value={body}
          onChangeText={setBody}
          multiline
        />
        <Text style={styles.wordCount}>
          {body.trim().split(/\s+/).filter(Boolean).length} of 200 words
        </Text>

        {/* Media Section */}
        <Text style={styles.sectionTitle}>
          Media <Text style={styles.optional}>(Optional)</Text>
        </Text>

        <View style={styles.mediaContainer}>
          <View style={styles.mediaHeaderRow}>
            <Text style={styles.label}>Add Photos or Videos</Text>
            <Text style={styles.countLabel}>
              {images.length + videos.length} of 5 items
            </Text>
          </View>

          <View style={styles.mediaGrid}>
            {[...images, ...videos].map((uri, idx) => (
              <View key={idx} style={styles.imageWrapper}>
                <Image source={{ uri }} style={styles.thumbnail} />
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() =>
                    Alert.alert("Delete?", "Remove this file?", [
                      { text: "Cancel", style: "cancel" },
                      {
                        text: "Delete",
                        style: "destructive",
                        onPress: () => {
                          setImages((prev) => prev.filter((u) => u !== uri));
                          setVideos((prev) => prev.filter((u) => u !== uri));
                        },
                      },
                    ])
                  }
                >
                  <MaterialIcons name="close" size={14} color="#fff" />
                </TouchableOpacity>
              </View>
            ))}

            {images.length + videos.length < 5 && (
              <TouchableOpacity style={styles.mediaBox} onPress={openImageOptions}>
                <MaterialIcons name="add" size={28} color="#EA2934" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* Attach File */}
        <View style={styles.mediaContainer}>
          <View style={styles.mediaHeaderRow}>
            <Text style={styles.label}>Attach File</Text>
            <Text style={styles.countLabel}>Below 10MB</Text>
          </View>

          <TouchableOpacity style={styles.mediaBox} onPress={attachFile}>
            <MaterialIcons name="attach-file" size={26} color="#EA2934" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Sheet */}
      {showPickerSheet && (
        <View style={styles.sheetBackdrop}>
          <View style={styles.sheetGroup}>
            <View style={styles.sheet}>
              <TouchableOpacity
                style={styles.sheetOption}
                onPress={() => {
                  setShowPickerSheet(false);
                  pickMedia(true);
                }}
              >
                <Text style={styles.sheetText}>Take Photo or Video</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.sheetOption, styles.lastOption]}
                onPress={() => {
                  setShowPickerSheet(false);
                  pickMedia(false);
                }}
              >
                <Text style={styles.sheetText}>Choose from Library</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.cancelWrapper}>
              <TouchableOpacity
                style={styles.cancelOption}
                onPress={() => setShowPickerSheet(false)}
              >
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    </Modal>
  );
}
