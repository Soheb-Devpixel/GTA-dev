import { db } from "../config/firebase.js";
import admin from "firebase-admin";

// 🔹 Get all events for a specific group
export const getGroupEvents = async (req, res) => {
  try {
    const { groupId } = req.params;

    // Step 1: get all event refs from Groups/{groupId}/Events
    const groupEventsSnapshot = await db
      .collection("Groups")
      .doc(groupId)
      .collection("Events")
      .get();

    if (groupEventsSnapshot.empty) {
      return res.status(200).json({
        success: true,
        totalCount: 0,
        events: [],
      });
    }

    // Step 2: extract event IDs
    const eventIds = groupEventsSnapshot.docs.map((doc) => doc.id);

    // Step 3: fetch those event docs from main Events collection
    const eventFetchPromises = eventIds.map(async (eventId) => {
      const eventDoc = await db.collection("Events").doc(eventId).get();
      return eventDoc.exists ? { id: eventDoc.id, ...eventDoc.data() } : null;
    });

    const eventDetails = (await Promise.all(eventFetchPromises)).filter(Boolean);

    res.status(200).json({
      success: true,
      totalCount: eventDetails.length,
      events: eventDetails,
    });
  } catch (error) {
    console.error("❌ Error fetching group events:", error);
    res.status(500).json({ error: "Failed to fetch group events" });
  }
};

// 🔹 Get only upcoming events for a group (startDate > now)
export const getUpcomingGroupEvents = async (req, res) => {
  try {
    const { groupId } = req.params;
    const now = admin.firestore.Timestamp.now();

    // Step 1: get event IDs from Groups/{groupId}/Events
    const groupEventsSnapshot = await db
      .collection("Groups")
      .doc(groupId)
      .collection("Events")
      .get();

    if (groupEventsSnapshot.empty) {
      return res.status(200).json({
        success: true,
        totalCount: 0,
        events: [],
      });
    }

    // Step 2: extract event IDs
    const eventIds = groupEventsSnapshot.docs.map((doc) => doc.id);

    // Step 3: fetch details & filter by upcoming startDate
    const eventFetchPromises = eventIds.map(async (eventId) => {
      const eventDoc = await db.collection("Events").doc(eventId).get();
      if (eventDoc.exists) {
        const data = eventDoc.data();
        if (data.startDate && data.startDate > now) {
          return { id: eventDoc.id, ...data };
        }
      }
      return null;
    });

    const upcomingEvents = (await Promise.all(eventFetchPromises)).filter(Boolean);

    res.status(200).json({
      success: true,
      totalCount: upcomingEvents.length,
      events: upcomingEvents,
    });
  } catch (error) {
    console.error("❌ Error fetching upcoming group events:", error);
    res.status(500).json({ error: "Failed to fetch upcoming group events" });
  }
};
