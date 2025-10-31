import apiClient from "./apiClient";

export interface Group {
  id?: string;
  name: string;
  description?: string;
  type?: "public" | "private";
  city?: string;
  country?: string;
  coverImageUrl?: string;
  createdBy?: string;
  createdDate?: string;
  membersCount?: number;
  eventsCount?: number;
  visibility?: string;
  status?: string;
}

// ✅ Get all groups (public or user-accessible)
export const fetchGroups = async (): Promise<Group[]> => {
  const response = await apiClient.get("/groups");
  return response.data;
};

// ✅ Get a single group by ID
export const fetchGroupById = async (groupId: string): Promise<Group> => {
  const response = await apiClient.get(`/groups/${groupId}`);
  return response.data;
};

// ✅ Create a new group
export const createGroup = async (data: Group) => {
  const response = await apiClient.post("/groups", data);
  return response.data;
};

// ✅ Update group details
export const updateGroup = async (groupId: string, data: Partial<Group>) => {
  const response = await apiClient.put(`/groups/${groupId}`, data);
  return response.data;
};

// ✅ Delete a group (soft delete)
export const deleteGroup = async (groupId: string) => {
  const response = await apiClient.delete(`/groups/${groupId}`);
  return response.data;
};

// ✅ Get group members
export const fetchGroupMembers = async (groupId: string) => {
  const response = await apiClient.get(`/groups/${groupId}/members`);
  return response.data;
};

// ✅ Add member to a group
export const addGroupMember = async (groupId: string, memberData: any) => {
  const response = await apiClient.post(`/groups/${groupId}/members`, memberData);
  return response.data;
};

// ✅ Remove a member
export const removeGroupMember = async (groupId: string, memberId: string) => {
  const response = await apiClient.delete(`/groups/${groupId}/members/${memberId}`);
  return response.data;
};
