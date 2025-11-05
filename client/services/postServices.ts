import apiClient from "./apiClient";

export const fetchGroupPosts = async (groupId: string) => {
  const { data } = await apiClient.get(`/groups/${groupId}/posts`);
  return data.posts;
};

export const fetchPostById = async (postId: string) => {
  const { data } = await apiClient.get(`/groups/post/${postId}`);
  return data;
};