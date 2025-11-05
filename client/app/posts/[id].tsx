import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Modal,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import {
  horizontalScale,
  verticalScale,
  moderateScale,
} from "../../theme/Metrics";
import { fetchPostById } from "@/services/postServices";

export default function PostDetailsPage() {
  const { id } = useLocalSearchParams();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const [isCommentsVisible, setCommentsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [likeCount, setLikeCount] = useState(0);
  const [commentCount, setCommentCount] = useState(0);
  const [newComment, setNewComment] = useState("");
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<any[]>([]);

  useEffect(() => {
    const loadPost = async () => {
      try {
        const data = await fetchPostById(id as string);
        setPost(data);
        setLikeCount(data.likes);
        setCommentCount(data.comments);
      } catch (error) {
        console.error("Error loading post:", error);
      } finally {
        setLoading(false);
      }
    };
    loadPost();
  }, [id]);

  if (loading) return <Text>Loading...</Text>;
  if (!post) return <Text>No Post Found</Text>;

  const imagesToShow =
    post.photos?.length > 0
      ? post.photos
      : ["https://picsum.photos/seed/default/600/400"];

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
          <Ionicons name="chevron-back" size={moderateScale(24)} color="#000" />
        </TouchableOpacity>

        <View style={styles.authorRow}>
          <View style={styles.defaultAvatar}>
            <Ionicons name="person" size={moderateScale(20)} color="#fff" />
          </View>

          <View>
            <Text style={styles.authorName}>{post.postedBy}</Text>
            <Text style={styles.postDate}>{post.postedDate}</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.moreBtn}>
          <Ionicons
            name="ellipsis-vertical"
            size={moderateScale(20)}
            color="#000"
          />
        </TouchableOpacity>
      </View>

      <View style={styles.shadowDivider} />

      {/* 📸 Image Slider */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        pagingEnabled
        style={styles.imageScroll}
      >
        {imagesToShow.map((uri: string, index: number) => (
          <Image
            key={index}
            source={{ uri }}
            style={styles.galleryImage}
            resizeMode="cover"
          />
        ))}
      </ScrollView>

      {/* Pagination Dots */}
      <View style={styles.dotsContainer}>
        {imagesToShow.map((_: string, index: number) => (
          <View
            key={index}
            style={[styles.dot, activeIndex === index && styles.activeDot]}
          />
        ))}
      </View>

      {/* Post Content */}
      <ScrollView
        style={styles.contentScroll}
        contentContainerStyle={{ paddingBottom: verticalScale(80) }}
      >
        <View style={styles.postContent}>
          <Text style={styles.postTitle}>{post.description}</Text>
        </View>
      </ScrollView>

      {/* Like + Comment + Share Bar */}
      <View style={styles.stickyBar}>
        <TouchableOpacity style={styles.engageBtn} onPress={toggleLike}>
          <Ionicons
            name={liked ? "heart" : "heart-outline"}
            size={moderateScale(20)}
            color="#EA2934"
          />
          <Text style={styles.likeText}>{likeCount} Likes</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.engageBtn}
          onPress={() => setCommentsVisible(true)}
        >
          <Ionicons
            name="chatbubble-outline"
            size={moderateScale(20)}
            color="#FFB803"
          />
          <Text style={styles.commentText}>{commentCount} Comments</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.engageBtn}>
          <Ionicons
            name="share-outline"
            size={moderateScale(20)}
            color="#000"
          />
          <Text style={styles.engageText}>Share</Text>
        </TouchableOpacity>
      </View>

      {/* Comments Modal + Input same as before */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: horizontalScale(16),
    paddingTop: verticalScale(70),
    paddingBottom: verticalScale(10),
  },
  backBtn: { paddingRight: horizontalScale(8) },
  authorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(10),
  },
  avatar: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: moderateScale(20),
  },
  authorName: { fontSize: moderateScale(15), fontWeight: "600" },
  postDate: { fontSize: moderateScale(12), color: "#808080" },
  moreBtn: { marginLeft: "auto" },

  imageScroll: {
    marginTop: verticalScale(30),
    paddingHorizontal: horizontalScale(16),
    height: verticalScale(220),
    marginBottom: verticalScale(-300),
  },
  galleryImage: {
    width: horizontalScale(370),
    height: verticalScale(220),
    borderRadius: moderateScale(16),
    marginRight: horizontalScale(16),
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: verticalScale(8),
  },
  dot: {
    height: moderateScale(8),
    width: moderateScale(8),
    borderRadius: moderateScale(4),
    backgroundColor: "#ccc",
    marginHorizontal: horizontalScale(4),
  },
  activeDot: { backgroundColor: "#5E5E5E" },

  postContent: { paddingHorizontal: horizontalScale(16) },
  postTitle: { fontSize: moderateScale(16) },

  contentScroll: {
    flex: 1,
    paddingTop: verticalScale(12), // optional spacing; adjust as needed
  },

  stickyBar: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: verticalScale(12),
    borderTopWidth: 0.5,
    borderTopColor: "#eee",
    backgroundColor: "#fff",
    position: "absolute",
    bottom: verticalScale(80),
    left: 0,
    right: 0,
  },
  engageBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: horizontalScale(4),
  },
  engageText: { fontSize: moderateScale(14), color: "#000" },
  likeText: { fontSize: moderateScale(14), color: "#EA2934" },
  commentText: { fontSize: moderateScale(14), color: "#FFB803" },

  shadowDivider: {
    height: verticalScale(1),
    backgroundColor: "#E5E5E5",
    elevation: 3,
  },

  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    padding: horizontalScale(16),
    maxHeight: "70%",
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: verticalScale(12),
  },
  modalTitle: { fontSize: moderateScale(16), fontWeight: "600" },
  commentItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: verticalScale(10),
    borderBottomWidth: 0.5,
    borderBottomColor: "#eee",
  },
  commentAvatar: {
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    marginRight: horizontalScale(10),
  },
  commentName: {
    fontWeight: "600",
    fontSize: moderateScale(14),
    marginBottom: verticalScale(2),
  },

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
    backgroundColor: "rgba(105, 159, 216, 1)",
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
  defaultAvatar:{
    width: moderateScale(36),
    height: moderateScale(36),
    borderRadius: moderateScale(18),
    backgroundColor: "rgba(105, 159, 216, 1)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: horizontalScale(10),

  }
});
