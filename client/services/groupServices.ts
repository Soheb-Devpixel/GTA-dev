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

export const fetchNotJoinedGroups = async (userId: string) => {
  const res = await apiClient.get(`/userGroups/notjoined?userId=${userId}`);
  return res.data.groups || [];
};


// ✅ Get a single group by ID
export const fetchGroupById = async (groupId: string): Promise<Group> => {
  const response = await apiClient.get(`/groups/${groupId}`);
  return response.data;
};



// 🔹 Fetch a single group’s full details by ID
export const fetchGroupDetailsById = async (groupId: string): Promise<any> => {
  try {
    console.log("Fetching groupId:", groupId);
    const { data } = await apiClient.get(`/groups/${groupId}/details`);
    return data?.group || null;
  } catch (error: any) {
    console.error("❌ Error fetching group by ID:", error);
    throw error;
  }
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



export const requestToJoinGroup = async (
  userId: string,
  groupId: string,
  extraData?: Record<string, any>
) => {
  try {
    const body = {
      userId,
      groupId,
      ...extraData, 
    };
    const { data } = await apiClient.post("/groups/request-to-join", body);
    return data;
  } catch (error: any) {
    console.error("❌ Error in requestToJoinGroup:", error);
    throw error;
  }
};


export const joinPublicGroup = async (userId: string, groupId: string) => {
  const res = await apiClient.post("/groups/join-public-group", {
    userId,
    groupId,
  });
  return res.data;
};


export const updateFavoriteGroup = async (userId: string, groupId: string, favorite: boolean) => {
  const response = await apiClient.patch(`/userGroups/${userId}/${groupId}/favorite`, { favorite });
  return response.data;
};

export const getFavoriteStatus = async (userId: string, groupId: string) => {
  const res = await apiClient.get(`/userGroups/${userId}/${groupId}/favorite`);
  return res.data; // { success: true, isFavorite: true/false }
};


export const fetchGroupDetailsByIdSmall = async (groupId: string) => {
  const res = await apiClient.get(`/groups/${groupId}/detailsless`);
  return res.data.data; // returns formatted group object
};

export const leaveGroup = async (userId: string, groupId: string) => {
  const res = await apiClient.post("/groups/leave-group", { userId, groupId });
  return res.data;
};