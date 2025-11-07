import apiClient from "./apiClient";
export interface UserGroupItem {
  groupId: string;
  groupName: string;
  groupImageUrl: string;
  favorite?: boolean;
}

export interface UserGroupsResponse {
  success: boolean;
  userId: string;
  joinedGroups: UserGroupItem[];
  requestedGroups: UserGroupItem[];
}

export const fetchUserGroupsById = async (userId: string) => {
  const response = await apiClient.get(`/userGroups/${userId}`);
  return response.data.joinedGroups;
};




export interface RequestedGroupInfo {
  groupId: string;
  groupName: string;
  groupImageUrl: string;
  groupMemberscount: number;
  grouopEventscount: number;
  groupVisibility: string;
}

export interface RequestedGroupsResponse {
  success: boolean;
  userId: string;
  requestedGroups: {
    accepted: RequestedGroupInfo[];
    pending: RequestedGroupInfo[];
    rejected: RequestedGroupInfo[];
  };
}

export const fetchRequestedGroups = async (
  userId: string
): Promise<RequestedGroupsResponse> => {
  const response = await apiClient.get(`/userGroups/${userId}/requested`);
  return response.data;
};


// User Event Serives

export const getUserRegisteredEvents = async(
  userId: string
) =>{
 const response = await apiClient.get(`/userGroups/${userId}/getmyevents`);
 return response.data;
}


export const getUserSavedEvents = async(
  userId: string
) =>{
 const response = await apiClient.get(`/userGroups/${userId}/getsavedevents`);
 return response.data;
}


export const getUserSavedEventIds = async(
  userId: string
)=>{
  const response = await apiClient.get(`/userGroups/${userId}/Events/getusereventflags`);
  return response.data;
}

export const saveUserEvent = async(
  userId: string,
  eventId: string
) => {
  const response = await apiClient.post(`/userGroups/${userId}/Events/${eventId}`);
} 

export const deleteUserSavedEvent = async(
  userId: string,
  eventId: string
) => {
  const response = await apiClient.delete(`/userGroups/${userId}/Events/${eventId}`);

}
