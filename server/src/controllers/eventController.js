// src/controllers/eventController.js
import { db, admin } from "../config/firebase.js";

// collection name – match your Firestore
const EVENTS_COLLECTION = "Events";

export const getAllEvents = async (req, res) => {
  try {
    // Fetch all documents from the Events collection
    const snapshot = await db.collection(EVENTS_COLLECTION).get();

    // Map Firestore docs to plain objects
    const events = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    // Return all events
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

export const getDailySchedule = async (req, res) => {
  try {
    const { eventId, programId } = req.params;

    if (!eventId || !programId) {
      return res.status(400).json({ error: "Missing eventId or programId in request parameters" });
    }

    // ✅ Access the nested document under "Program Schedule"
    const docRef = db
      .collection("Events") // or use your constant EVENTS_COLLECTION
      .doc(eventId)
      .collection("Program Schedule") // exact subcollection name
      .doc(programId);

    const docSnap = await docRef.get();

    if (!docSnap.exists) {
      return res.status(404).json({ error: "Program schedule not found for this event" });
    }

    // ✅ Return the document with its ID and data
    return res.status(200).json({
      id: docSnap.id,
      ...docSnap.data(),
    });
  } catch (err) {
    console.error("🔥 getDailySchedule error:", err);
    return res.status(500).json({ error: "Internal server error", details: err.message });
  }
};


export const getProgramSchedule = async (req, res) => {
  try {
    const { eventId } = req.params;
    const docRef = db.collection(EVENTS_COLLECTION).doc(eventId).collection("Program Schedule").get();
    const doc = await docRef.get();

    if (!doc.exists) {
      return res.status(404).json({ error: "Event not found" });
    }

    return res.status(200).json({ id: doc.id, ...doc.data() });
  } catch (err) {
    console.error("getProgramSchedule error:", err);
    return res.status(500).json({ error: err.message });
  }
}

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



export const loadEventsWithAttendees = async (req, res) => {
  try {
    const { events } = req.body;

    if (!Array.isArray(events) || events.length === 0) {
      return res.status(400).json({ error: "Events array is required" });
    }

    const batch = db.batch();

    for (const event of events) {
      const eventRef = db.collection("Events").doc(event.eventId);

      // Create Event document
      batch.set(eventRef, {
        eventId: event.eventId,
        eventName: event.eventName,
        description: event.description,
        createdBy: event.createdBy,
        createdDate: event.createdDate || new Date().toISOString(),
        updatedDate: event.updatedDate || new Date().toISOString(),
        startDate: event.startDate,
        endDate: event.endDate,
        registrationFee: event.registrationFee,
        interestedCount: event.interestedCount,
        attendeesCount: event.attendeesCount,
        capacity: event.capacity,
        visibility: event.visibility,
        status: event.status || "active",
        groupId: event.groupId || "",
        coverImageUrl: event.coverImageUrl || "",
      });

      // Add attendees subcollection
      const attendeesRef = eventRef.collection("Attendees");
      for (const attendee of event.attendees) {
        const attendeeRef = attendeesRef.doc(attendee.userId);
        batch.set(attendeeRef, {
          userName: attendee.userName,
          role: attendee.role || "attendee",
          status: attendee.status || "joined",
          joinedDate: attendee.joinedDate || new Date().toISOString(),
          paymentStatus: attendee.paymentStatus || "success",
        });
      }
    }

    await batch.commit();

    res.status(201).json({ message: "✅ 10 Events with attendees added successfully" });
  } catch (error) {
    console.error("❌ Error loading events:", error);
    res.status(500).json({ error: error.message });
  }
};




export const loadUserEvents = async (req, res) => {
  try {
    const { users } = req.body;

    if (!Array.isArray(users) || users.length === 0) {
      return res.status(400).json({ error: "Users array is required" });
    }

    const batch = db.batch();

    for (const user of users) {
      const userRef = db.collection("UserEvents").doc(user.userId);
      const eventsRef = userRef.collection("Events");

      if (!Array.isArray(user.events)) continue;

      user.events.forEach((event) => {
        const eventRef = eventsRef.doc(event.eventId);
        batch.set(eventRef, {
          saved: event.saved ?? true,
          savedDate: event.savedDate || new Date().toISOString(),
        });
      });
    }

    await batch.commit();

    res.status(201).json({ message: "✅ UserEvents loaded successfully" });
  } catch (error) {
    console.error("❌ Error loading user events:", error);
    res.status(500).json({ error: error.message });
  }
};
