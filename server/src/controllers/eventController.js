// src/controllers/eventController.js
import { db, admin } from "../config/firebase.js";

// collection name – match your Firestore
const EVENTS_COLLECTION = "Events";

// ✅ GET /api/events
export const getAllEvents = async (req, res) => {
  try {
    const snapshot = await db
      .collection(EVENTS_COLLECTION)
      .where("status", "==", "active")
      .orderBy("startDate", "asc")
      .get();

    const events = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return res.status(200).json(events);
  } catch (err) {
    console.error("getAllEvents error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ GET /api/events/upcoming
export const getUpcomingEvents = async (req, res) => {
  try {
    const now = new Date();
    const snapshot = await db
      .collection(EVENTS_COLLECTION)
      .where("status", "==", "active")
      .where("startDate", ">", now)
      .orderBy("startDate", "asc")
      .get();

    const events = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return res.status(200).json(events);
  } catch (err) {
    console.error("getUpcomingEvents error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ GET /api/events/search?query=...
export const searchEvents = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ error: "query param is required" });
    }

    // basic prefix search on eventName
    const snapshot = await db
      .collection(EVENTS_COLLECTION)
      .where("eventName", ">=", query)
      .where("eventName", "<=", query + "\uf8ff")
      .get();

    const events = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return res.status(200).json(events);
  } catch (err) {
    console.error("searchEvents error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ GET /api/events/:eventId
export const getEventById = async (req, res) => {
  try {
    const { eventId } = req.params;
    const docRef = db.collection(EVENTS_COLLECTION).doc(eventId);
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({ error: "Event not found" });
    }

    return res.status(200).json({ id: doc.id, ...doc.data() });
  } catch (err) {
    console.error("getEventById error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ POST /api/events
export const createEvent = async (req, res) => {
  try {
    const {
      eventName,
      description = "",
      startDate,
      endDate,
      capacity = 0,
      registrationFee = 0,
      coverImageUrl = "",
      groupId = "",
      createdBy = "",
      visibility = "public",
    } = req.body;

    if (!eventName || !startDate || !endDate) {
      return res
        .status(400)
        .json({ error: "eventName, startDate and endDate are required" });
    }

    const payload = {
      eventName,
      description,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      capacity,
      registrationFee,
      coverImageUrl,
      groupId,
      createdBy,
      visibility,
      status: "active",
      attendeesCount: 0,
      interestedCount: 0,
      createdDate: new Date(),
      updatedDate: new Date(),
    };

    const docRef = await db.collection(EVENTS_COLLECTION).add(payload);

    return res
      .status(201)
      .json({ message: "Event created successfully", id: docRef.id });
  } catch (err) {
    console.error("createEvent error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ PUT /api/events/:eventId
export const updateEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    const updateData = {
      ...req.body,
      updatedDate: new Date(),
    };

    await db.collection(EVENTS_COLLECTION).doc(eventId).update(updateData);

    return res.status(200).json({ message: "Event updated successfully" });
  } catch (err) {
    console.error("updateEvent error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ DELETE /api/events/:eventId  (soft delete)
export const deleteEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    await db
      .collection(EVENTS_COLLECTION)
      .doc(eventId)
      .update({ status: "inactive", updatedDate: new Date() });

    return res.status(200).json({ message: "Event deactivated successfully" });
  } catch (err) {
    console.error("deleteEvent error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ GET /api/events/:eventId/attendees
export const getEventAttendees = async (req, res) => {
  try {
    const { eventId } = req.params;

    const snapshot = await db
      .collection(EVENTS_COLLECTION)
      .doc(eventId)
      .collection("Attendees")
      .get();

    const attendees = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return res.status(200).json(attendees);
  } catch (err) {
    console.error("getEventAttendees error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ POST /api/events/:eventId/attendees
export const addEventAttendee = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { userId, userName = "", paymentStatus = "success" } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "userId is required" });
    }

    const attendeeRef = db
      .collection(EVENTS_COLLECTION)
      .doc(eventId)
      .collection("Attendees")
      .doc(userId);

    await attendeeRef.set({
      userId,
      userName,
      role: "attendee",
      joinedDate: new Date(),
      paymentStatus,
      status: "joined",
    });

    // increment attendeesCount on event
    await db
      .collection(EVENTS_COLLECTION)
      .doc(eventId)
      .update({
        attendeesCount: admin.firestore.FieldValue.increment(1),
      });

    return res.status(200).json({ message: "User joined the event" });
  } catch (err) {
    console.error("addEventAttendee error:", err);
    return res.status(500).json({ error: err.message });
  }
};

// ✅ DELETE /api/events/:eventId/attendees/:userId
export const removeEventAttendee = async (req, res) => {
  try {
    const { eventId, userId } = req.params;

    const attendeeRef = db
      .collection(EVENTS_COLLECTION)
      .doc(eventId)
      .collection("Attendees")
      .doc(userId);

    await attendeeRef.delete();

    await db
      .collection(EVENTS_COLLECTION)
      .doc(eventId)
      .update({
        attendeesCount: admin.firestore.FieldValue.increment(-1),
      });

    return res.status(200).json({ message: "User removed from event" });
  } catch (err) {
    console.error("removeEventAttendee error:", err);
    return res.status(500).json({ error: err.message });
  }
};
