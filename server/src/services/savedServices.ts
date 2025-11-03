import apiClient from "./apiClient";

// ✅ Save campaign (Add to Saved)
export const saveCampaign = async (userId: string, charityId: string) => {
  const res = await apiClient.post(`/charity/saved/${charityId}`, { userId });
  return res.data;
};

// ✅ Unsave campaign (Remove from Saved)
export const unsaveCampaign = async (userId: string, charityId: string) => {
  const res = await apiClient.delete(`/charity/saved/${charityId}`, {
    data: { userId },
  });
  return res.data;
};

// ✅ Get all saved campaigns for user
export const getSavedCampaigns = async (userId: string) => {
  const res = await apiClient.get(`/charity/saved/user/${userId}`);
  return res.data;
};
