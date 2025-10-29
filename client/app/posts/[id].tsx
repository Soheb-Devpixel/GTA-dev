import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Dimensions,
  Modal,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";

const { width } = Dimensions.get("window");

export default function PostDetailsPage() {

  const params = useLocalSearchParams();

  const authorNameParam = (params.authorName as string) || "Unknown";
  const timeAgoParam = (params.timeAgo as string) || "";
  const textParam = (params.text as string) || "";
  const thumbnailParam = (params.thumbnail as string) || "";
  const likesParam = Number(params.likes ?? 0);
  const commentsParam = Number(params.commentsCount ?? 0);

  let imagesFromParams: string[] = [];
  try {
    imagesFromParams = params.images ? JSON.parse(params.images as string) : [];
  } catch {
    imagesFromParams = [];
  }

 
  const [isCommentsVisible, setCommentsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [likeCount, setLikeCount] = useState(likesParam);
  const [commentCount, setCommentCount] = useState(commentsParam);
  const [newComment, setNewComment] = useState("");
  const [liked, setLiked] = useState(false);
  const profileImageParam = (params.profileImage as string) || "";
  const [comments, setComments] = useState<any[]>([]);


  const imagesToShow =
    imagesFromParams.length > 0
      ? imagesFromParams
      : thumbnailParam
      ? [thumbnailParam]
      : ["https://picsum.photos/seed/tech/600/400 "];

  const handleScroll = (event: any) => {
    const slide = Math.ceil(
      event.nativeEvent.contentOffset.x /
        event.nativeEvent.layoutMeasurement.width
    );
    if (slide !== activeIndex) setActiveIndex(slide);
  };

  const toggleLike = () => {
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
    setLiked(!liked);
  };

  const handleCommentSubmit = () => {
    if (newComment.trim()) {
      const newItem = {
        id: Date.now().toString(),
        name: "You",
        comment: newComment.trim(),
      };
      setComments((prev) => [newItem, ...prev]);
      setCommentCount((prev) => prev + 1);
      setNewComment("");
    }
  };

  return (
    <View style={styles.container}>
      {/* 🔙 Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="chevron-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.authorRow}>
          {profileImageParam !== "" ? (
            <Image source={{ uri: profileImageParam }} style={styles.avatar} />
          ) : (
            <View style={styles.defaultAvatar}>
              <Ionicons name="person" size={20} color="#fff" />
            </View>
          )}

          <View>
            <Text style={styles.authorName}>{authorNameParam}</Text>
            <Text style={styles.postDate}>{timeAgoParam}</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.moreBtn}>
          <Ionicons name="ellipsis-vertical" size={20} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={styles.shadowDivider} />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        pagingEnabled
        style={styles.imageScroll}
      >
        {imagesToShow.map((uri, index) => (
          <Image
            key={index}
            source={{ uri }}
            style={styles.galleryImage}
            resizeMode="cover"
          />
        ))}
      </ScrollView>

    
      <View style={styles.dotsContainer}>
        {imagesToShow.map((_, index) => (
          <View
            key={index}
            style={[styles.dot, activeIndex === index && styles.activeDot]}
          />
        ))}
      </View>


      <ScrollView
        style={styles.contentScroll}
        contentContainerStyle={{ paddingBottom: 80 }}
      >
        <View style={styles.postContent}>
          <Text style={styles.postTitle}>{textParam}</Text>
         
        </View>
      </ScrollView>

      
      <View style={styles.stickyBar}>
        <TouchableOpacity style={styles.engageBtn} onPress={toggleLike}>
          <Ionicons
            name={liked ? "heart" : "heart-outline"}
            size={20}
            color="#EA2934"
          />
          <Text style={styles.likeText}>{likeCount} Likes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.engageBtn}
          onPress={() => setCommentsVisible(true)}
        >
          <Ionicons name="chatbubble-outline" size={20} color="#FFB803" />
          <Text style={styles.commentText}>{commentCount} Comments</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.engageBtn}>
          <Ionicons name="share-outline" size={20} color="#000" />
          <Text style={styles.engageText}>Share</Text>
        </TouchableOpacity>
      </View>

      {/* 💬 Comment Modal */}
      <Modal
        animationType="slide"
        visible={isCommentsVisible}
        transparent={true}
        onRequestClose={() => setCommentsVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Comments ({commentCount})</Text>
              <TouchableOpacity onPress={() => setCommentsVisible(false)}>
                <Ionicons name="close" size={24} color="#000" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={comments}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <View style={styles.commentItem}>
                  <Image
                    source={{
                      uri: "https://randomuser.me/api/portraits/men/32.jpg",
                    }}
                    style={styles.commentAvatar}
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={styles.commentName}>{item.name}</Text>
                    <Text style={styles.commentText}>{item.comment}</Text>
                  </View>
                </View>
              )}
              contentContainerStyle={{ paddingBottom: 20 }}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </Modal>

      {/* ✍️ Comment Input Section */}
      <View style={styles.commentSection}>
        <View style={styles.commentDivider} />
        <View style={styles.commentBoxWrapper}>
<View style={styles.defaultCommentAvatar}>
  <Ionicons name="person" size={20} color="#fff" />
</View>

          <View style={styles.commentInputContainer}>
            <TextInput
              style={styles.commentInput}
              placeholder="Comments..."
              placeholderTextColor="#999"
              value={newComment}
              onChangeText={setNewComment}
            />
            <TouchableOpacity onPress={handleCommentSubmit}>
              <Ionicons name="send-outline" size={22} color="#EA2934" />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 70,
    paddingBottom: 10,
  },
  backBtn: { paddingRight: 8, paddingVertical: 6 },
  authorRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  authorName: { fontSize: 15, fontWeight: "600" },
  postDate: { fontSize: 12, color: "#808080" },
  moreBtn: { marginLeft: "auto", paddingVertical: 6 },

  imageScroll: {
    marginTop: 20,
    paddingHorizontal: 16,
    height: 220,
    marginBottom: -390,
  },
  galleryImage: {
    width: 330,
    height: 220,
    borderRadius: 16,
    marginRight: 16,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 8,
  },
  dot: {
    height: 8,
    width: 8,
    borderRadius: 4,
    backgroundColor: "#ccc",
    marginHorizontal: 4,
  },
  activeDot: { backgroundColor: "#5E5E5E" },

  contentScroll: { flex: 1 },
  postContent: { paddingHorizontal: 16 },
  postTitle: { fontSize: 17, fontWeight: "600", marginBottom: 6 },
  tags: { fontSize: 13, color: "#EA2934", marginBottom: 10 },
  postBody: { fontSize: 14, color: "#333", lineHeight: 20 },

  stickyBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 12,
    borderTopWidth: 0.5,
    borderTopColor: "#eee",
    backgroundColor: "#fff",
    position: "absolute",
    bottom: 56,
    left: 0,
    right: 0,
    zIndex: 100,
    paddingBottom:10, 
  },
  engageBtn: { flexDirection: "row", alignItems: "center", gap: 4 },
  engageText: { fontSize: 14, color: "#000" },
  likeText: { fontSize: 14, color: "#EA2934" },
  commentText: { fontSize: 14, color: "#FFB803" },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    maxHeight: "70%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  modalTitle: { fontSize: 16, fontWeight: "600" },
  commentItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: "#eee",
  },
  commentAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 10,
  },
  commentName: { fontWeight: "600", fontSize: 14, marginBottom: 2 },
  shadowDivider: {
    height: 1,
    backgroundColor: "#E5E5E5",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 2,
    elevation: 3,
  },
  defaultAvatar: {
    width: 35,
    height: 35,
    borderRadius: 20,
    backgroundColor: "rgba(105, 159, 216, 1)",
    justifyContent: "center",
    alignItems: "center",
  },

  
  commentSection: {
    backgroundColor: "#fff",
    paddingBottom: 8,
  },
  commentDivider: {
    height: 1,
    backgroundColor: "#E5E5E5",
    marginBottom: 8,
  },
  commentBoxWrapper: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
  },
  defaultCommentAvatar: {
  width: 36,
  height: 36,
  borderRadius: 18,
  backgroundColor: "rgba(105, 159, 216, 1)",
  justifyContent: "center",
  alignItems: "center",
  marginRight: 10,
},

  commentInputContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E5E5",
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
    paddingTop:0,
  },
  commentInput: {
    flex: 1,
    fontSize: 14,
    color: "#000",
  },
});
