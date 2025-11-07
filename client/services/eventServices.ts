import { Timestamp } from "firebase/firestore";
import apiClient from "./apiClient";


export interface Event {
  id?: string;
  eventName: string;
  description?: string;
  startDate: Timestamp;
  endDate?: Timestamp;
  venue?: string;
  capacity?: number;
  registrationFee?: number;
  attendeesCount?: number;
  interestedCount?: number;
  coverImageUrl?: string;
  createdBy?: string;
  createdDate?: string;
  updatedDate?: string;
  groupId?: string;
  status?: string;
  visibility?: string;
  rules?: string;
  city?:string;
}

export interface Attendee {
  id?: string;
  userName: string;
  role?: string;
  status?: string;
  paymentStatus?: string;
  joinedDate?: string;
}

// ====== EVENT ENDPOINTS ======

// ✅ Get all events (active/public)
export const fetchEvents = async (): Promise<Event[]> => {
  const response = await apiClient.get("/events");
  return response.data;
};

// ✅ Get event by ID
export const fetchEventById = async (eventId: string): Promise<Event> => {
  const response = await apiClient.get(`/events/${eventId}`);
  return response.data;
};

// ✅ Create new event (admin)
export const createEvent = async (data: Event) => {
  const response = await apiClient.post("/events", data);
  return response.data;
};

// ✅ Update event details
export const updateEvent = async (eventId: string, data: Partial<Event>) => {
  const response = await apiClient.put(`/events/${eventId}`, data);
  return response.data;
};

// ✅ Delete event (soft delete)
export const deleteEvent = async (eventId: string) => {
  const response = await apiClient.delete(`/events/${eventId}`);
  return response.data;
};

export const getUpcomingEvents = async (): Promise<Event[]> => {
  const response = await apiClient.get("/events/upcoming");
  return response.data.events;
};

// ====== ATTENDEE ENDPOINTS ======

// ✅ Get all attendees for an event
export const fetchAttendees = async (eventId: string): Promise<Attendee[]> => {
  const response = await apiClient.get(`/events/${eventId}/attendees`);
  return response.data;
};

// ✅ Add attendee (user joins event)
export const addAttendee = async (eventId: string, data: Attendee) => {
  const response = await apiClient.post(`/events/${eventId}/attendees`, data);
  return response.data;
};

// ✅ Remove attendee
export const removeAttendee = async (eventId: string, attendeeId: string) => {
  const response = await apiClient.delete(`/events/${eventId}/attendees/${attendeeId}`);
  return response.data;
};

// Program Schedule Services

export const fetchProgramSchedule = async (eventId: string) => {
  const response = await apiClient.get(`/events/${eventId}/programschedule`);
  return response.data.programs || [];
};

/**
 * ✅ Get details for a specific program (e.g., Program1)
 * Example: GET /api/events/:eventId/programschedule/:programId
 */
export const fetchDailySchedule = async (eventId: string, programId: string) => {
  const response = await apiClient.get(`/events/${eventId}/programschedule/${programId}`);
  return response.data; // Return raw Firestore data (Description, Schedule, etc.)
};

/**
 * ✅ Get speakers for a specific program (Program1)
 * Example: GET /api/events/:eventId/programschedule/:programId/speakers
 */

export const fetchProgramSpeakers = async (eventId: string, programId: string) => {
  const response = await apiClient.get(
    `/events/${eventId}/programschedule/${programId}/speakers`
  );
  return response.data.speakers || [];
};