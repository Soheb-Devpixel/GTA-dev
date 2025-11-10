import apiClient from "./apiClient";

export const fetchGroupPosts = async (groupId: string) => {
  const { data } = await apiClient.get(`/groups/${groupId}/posts`);
  return data.posts;
};

export const fetchPostById = async (postId: string) => {
  const { data } = await apiClient.get(`/groups/post/${postId}`);
  return data;
};

export const likePost = async (postId: string, userId: string) => {
  try {
    if(!postId || !userId){
      return;
    }
    const { data } = await apiClient.post(`/posts/${postId}/user/${userId}/like`);
    return data; // { success, message }
  } catch (error: any) {
    console.error("❌ likePost error:", error);
    throw new Error(
      error.response?.data?.message || error.message || "Failed to like post"
    );
  }
};
export const unlikePost = async (postId: string, userId: string) => {
  try {
    const { data } = await apiClient.post(`/posts/${postId}/user/${userId}/unlike`);
    return data; // { success, message }
  } catch (error: any) {
    console.error("❌ Unlikepost error:", error);
    throw new Error(
      error.response?.data?.message || error.message || "Failed to unlike post"
    );
  }
};


export const createPost = async ({
  title,
  description,
  postedBy,
  groupId,
  photos = [],
  videos = [],
  attachments = [],
  
}: {
  title: string;
  description: string;
  postedBy: string;
  groupId: string;
  photos?: any[];
  videos?: any[];
  attachments?: any[];
  
}) => {
  try {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("postedBy", postedBy);
    formData.append('groupId',groupId);

    // 🖼️ Photos
    photos.forEach((file, idx) => {
      formData.append("photos", {
        uri: file.uri || file, // React Native or web
        name: file.name || `photo_${idx}.jpg`,
        type: file.type || "image/jpeg",
      } as any);
    });

    // 🎥 Videos
    videos.forEach((file, idx) => {
      formData.append("videos", {
        uri: file.uri || file,
        name: file.name || `video_${idx}.mp4`,
        type: file.type || "video/mp4",
      } as any);
    });

    // 📎 Attachments
    attachments.forEach((file, idx) => {
      formData.append("attachments", {
        uri: file.uri || file,
        name: file.name || `attachment_${idx}.pdf`,
        type: file.type || "application/pdf",
      } as any);
    });

    // ✅ Send via Axios client
    const { data } = await apiClient.post("/posts/createpost", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return data; // contains { success, message, data: { postId, photos, videos, ... } }
  } catch (error: any) {
    console.error("❌ createPost error:", error);
    throw new Error(
      error.response?.data?.message || error.message || "Failed to create post"
    );
  }
};