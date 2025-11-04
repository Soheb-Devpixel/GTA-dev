import apiClient from "./apiClient";

// ✅ Define nested types first
export interface GeoLocation {
  latitude: number;
  longitude?: number;
}

// ✅ Full Group type — covers both public and private structures
export interface Group {
  // Identifiers
  groupId: string;
  groupName: string;

  // Descriptive info
  description?: string;
  country?: string;
  city?: string;

  // Visibility & policies
  visibility: "public" | "private";
  joinPolicy: "open" | "request";

  // Creation / approval info
  createdBy: string;
  createdDate: string | Date | { _seconds: number; _nanoseconds: number };
  approvedBy?: string;
  approvedDate?: string | Date | { _seconds: number; _nanoseconds: number };

  // Admins & members
  adminIds?: string[];
  membersCount: number;

  // Status
  status: "active" | "approved" | "pending" | "inactive";

  // Media & UI
  groupImageUrl?: string;
  backgroundColor?: string;
  notifications: number;

  // Location
  geo?: GeoLocation;
  longitude?: number; // some older docs had longitude at top level
  eventsCount: number;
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

// ✅ Update group details (Partial means you can update any subset of fields)
export const updateGroup = async (groupId: string, data: Partial<Group>) => {
  const response = await apiClient.put(`/groups/${groupId}`, data);
  return response.data;
};

// ✅ Delete a group (soft delete)
export const deleteGroup = async (groupId: string) => {
  const response = await apiClient.delete(`/groups/${groupId}`);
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


export const fetchGroupHeaderById = async (groupId: string): Promise<any> => {
  console.log(groupId)
  const { data } = await apiClient.get(`/groups/${groupId}`);
  return data.group;
};


export const fetchGroupMembers = async (groupId: string): Promise<any[]> => {
  try {
    const { data } = await apiClient.get(`/groups/${groupId}/members`);
    return data.members || [];
  } catch (error: any) {
    console.error("❌ Error fetching group members:", error);
    throw error;
  }
};


// 🔹 Fetch all events for a group
export const fetchGroupEvents = async (groupId: string) => {
  try {
    const res = await apiClient.get(`/groupsEvents/${groupId}/events`);
    return res.data?.events || [];
  } catch (error) {
    console.error("❌ Error fetching group events:", error);
    throw error;
  }
};

// 🔹 Fetch only upcoming events for a group
export const fetchUpcomingGroupEvents = async (groupId: string) => {
  try {
    const res = await apiClient.get(`/groupsEvents/${groupId}/events/upcoming`);
    return res.data?.events || [];
  } catch (error) {
    console.error("❌ Error fetching upcoming events:", error);
    throw error;
  }
};