import apiClient from "./apiClient";

export interface Charity {
  id?: string;
  name: string;
  description?: string;
  goalAmount: number;
  raisedAmount?: number;
  donorsCount?: number;
  startDate: string;
  endDate: string;
  createdBy?: string;
  coverImageUrl?: string;
  campaignType?: string; 
  isFeatured?: boolean; 
  status?: string;
}

export interface Donation {
  id?: string;
  userId: string;
  amount: number;
  currency?: string;
  message?: string;
  paymentMode?: string;
  transactionId: string;
  donationDate?: string;
  status?: string;
}

// ✅ Get all active charities
export const fetchCharities = async (): Promise<Charity[]> => {
  const response = await apiClient.get("/charity");
  return response.data;
};

// ✅ Get details for a single charity
export const fetchCharityById = async (charityId: string): Promise<Charity> => {
  const response = await apiClient.get(`/charity/${charityId}`);
  return response.data;
};

// ✅ Create a new charity campaign
export const createCharity = async (data: Charity) => {
  const response = await apiClient.post("/charity", data);
  return response.data;
};

// ✅ Update charity
export const updateCharity = async (charityId: string, data: Partial<Charity>) => {
  const response = await apiClient.put(`/charity/${charityId}`, data);
  return response.data;
};

// ✅ Soft delete charity
export const deleteCharity = async (charityId: string) => {
  const response = await apiClient.delete(`/charity/${charityId}`);
  return response.data;
};

// ✅ Get all donations for a charity
export const fetchDonations = async (charityId: string): Promise<Donation[]> => {
  const response = await apiClient.get(`/charity/${charityId}/donations`);
  return response.data;
};

// ✅ Add a new donation
export const addDonation = async (charityId: string, data: Donation) => {
  const response = await apiClient.post(`/charity/${charityId}/donations`, data);
  return response.data;
};

// ✅ Delete a donation (optional admin)
export const deleteDonation = async (charityId: string, donationId: string) => {
  const response = await apiClient.delete(
    `/charity/${charityId}/donations/${donationId}`
  );
  return response.data;
};
export const fetchCharitiesByType = async (
  campaignType: string
): Promise<Charity[]> => {
  const response = await apiClient.get("/charity");
  return response.data.filter(
    (c: Charity) =>
      c.campaignType?.toLowerCase() === campaignType.toLowerCase()
  );
};