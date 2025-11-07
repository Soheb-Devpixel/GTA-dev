import React from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../../../theme/Metrics";


interface PostCommentInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void; 
}

export default function PostCommentInput({
  value,
  onChange,
  onSubmit,
}: PostCommentInputProps) {
  return (
    <View style={styles.commentSection}>
      <View style={styles.commentDivider} />

      <View style={styles.commentBoxWrapper}>
        <View style={styles.defaultCommentAvatar}>
          <Ionicons name="person" size={moderateScale(20)} color="#fff" />
        </View>

        <View style={styles.commentInputContainer}>
          <TextInput
            style={styles.commentInput}
            placeholder="Add a comment..."
            placeholderTextColor="#999"
            value={value}
            onChangeText={onChange}
            returnKeyType="send"
            onSubmitEditing={() => onSubmit(value)}
          />
          <TouchableOpacity onPress={() => onSubmit(value)}>
            <Ionicons
              name="send-outline"
              size={moderateScale(22)}
              color="#373737"
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  commentSection: {
    backgroundColor: "#fff",
    paddingBottom: verticalScale(8),
  },
  commentDivider: {
    height: verticalScale(1),
    backgroundColor: "#E5E5E5",
    marginBottom: verticalScale(15),
  },
  commentBoxWrapper: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: horizontalScale(16),
  },
  defaultCommentAvatar: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    backgroundColor: "rgba(105,159,216,1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: horizontalScale(10),
  },
  commentInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: moderateScale(20),
    paddingHorizontal: horizontalScale(12),
    paddingVertical: verticalScale(4),
  },
  commentInput: {
    flex: 1,
    fontSize: moderateScale(14),
    color: "#000",
  },
});
