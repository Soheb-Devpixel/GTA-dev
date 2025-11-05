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
// export const getUpcomingGroupEvents = async (req, res) => {
//   try {
//     const { groupId } = req.params;
//     const now = admin.firestore.Timestamp.now();

//     const groupEventsSnapshot = await db
//       .collection("Groups")
//       .doc(groupId)
//       .collection("Events")
//       .get();

//     if (groupEventsSnapshot.empty) {
//       return res.status(200).json({
//         success: true,
//         totalCount: 0,
//         events: [],
//       });
//     }

//     const eventIds = groupEventsSnapshot.docs.map((doc) => doc.id);

//     const eventFetchPromises = eventIds.map(async (eventId) => {
//       const eventDoc = await db.collection("Events").doc(eventId).get();
//       if (!eventDoc.exists) return null;

//       const data = eventDoc.data();

//       // ✅ Compare Timestamps directly
//       if (data.startDate && data.startDate.toMillis() > now.toMillis()) {
//         const startDate = data.startDate.toDate();
//         const endDate = data.endDate?.toDate?.();

//         // ✅ Format both date & time in backend
//         const optionsDate = { day: "numeric", month: "short", year: "numeric" };
//         const optionsTime = { hour: "2-digit", minute: "2-digit", hour12: true };

//         const formattedStartDate = startDate.toLocaleDateString("en-IN", optionsDate);
//         const formattedStartTime = startDate.toLocaleTimeString("en-IN", optionsTime);

//         const formattedEndDate = endDate
//           ? endDate.toLocaleDateString("en-IN", optionsDate)
//           : null;
//         const formattedEndTime = endDate
//           ? endDate.toLocaleTimeString("en-IN", optionsTime)
//           : null;

//         return {
//           eventId: eventDoc.id,
//           eventName: data.eventName || "",
//           startDate: formattedStartDate,
//           startTime: formattedStartTime,
//           endDate: formattedEndDate,
//           endTime: formattedEndTime,
//           venue: data.venue || "",
//           location: data.location || "",
//           coverImageUrl: data.coverImageUrl || "",
//           attendeesCount: data.attendeesCount || 0,
//           interestedCount: data.interestedCount || 0,
//           visibility: data.visibility || "public",
//           status: data.status || "active",
//         };
//       }

//       return null;
//     });

//     const upcomingEvents = (await Promise.all(eventFetchPromises)).filter(Boolean);

//     res.status(200).json({
//       success: true,
//       totalCount: upcomingEvents.length,
//       events: upcomingEvents,
//     });
//   } catch (error) {
//     console.error("❌ Error fetching upcoming group events:", error);
//     res.status(500).json({ error: "Failed to fetch upcoming group events" });
//   }
// };



// export const getUpcomingGroupEvents = async (req, res) => {
//   try {
//     const { groupId } = req.params;
//     const now = admin.firestore.Timestamp.now();

//     // 1️⃣ Get all event IDs linked to this group
//     const groupEventsSnapshot = await db
//       .collection("Groups")
//       .doc(groupId)
//       .collection("Events")
//       .get();

//     if (groupEventsSnapshot.empty) {
//       return res.status(200).json({
//         success: true,
//         totalCount: 0,
//         events: [],
//       });
//     }

//     const eventIds = groupEventsSnapshot.docs.map((doc) => doc.id);

//     // 2️⃣ Fetch all events from main Events collection in parallel
//     const eventFetchPromises = eventIds.map(async (eventId) => {
//       const eventDoc = await db.collection("Events").doc(eventId).get();
//       if (!eventDoc.exists) return null;

//       const data = eventDoc.data();

//       // 3️⃣ Include only upcoming events
//       if (data.startDate && data.startDate.toMillis() > now.toMillis()) {
//         const startDate = data.startDate.toDate();
//         const endDate = data.endDate?.toDate?.();

//         const optionsDate = { day: "numeric", month: "short", year: "numeric" };
//         const optionsTime = { hour: "2-digit", minute: "2-digit", hour12: true };

//         return {
//           id: eventDoc.id,
//           eventName: data.eventName || "",
//           description: data.description || "",
//           startDate: startDate?.toLocaleDateString("en-IN", optionsDate) || "",
//           startTime: startDate?.toLocaleTimeString("en-IN", optionsTime) || "",
//           endDate: endDate?.toLocaleDateString("en-IN", optionsDate) || "",
//           endTime: endDate?.toLocaleTimeString("en-IN", optionsTime) || "",
//           venue: data.venue || "",
//           capacity: data.capacity || 0,
//           registrationFee: data.registrationFee || 0,
//           attendeesCount: data.attendeesCount || 0,
//           interestedCount: data.interestedCount || 0,
//           coverImageUrl: data.coverImageUrl || "",
//           createdBy: data.createdBy || "",
//           createdDate: data.createdDate || "",
//           updatedDate: data.updatedDate || "",
//           groupId: data.groupId || "",
//           status: data.status || "",
//           visibility: data.visibility || "",
//           rules: data.rules || "",
//         };
//       }

//       return null;
//     });

//     // 4️⃣ Resolve and filter out nulls
//     const upcomingEvents = (await Promise.all(eventFetchPromises)).filter(Boolean);

//     // 5️⃣ Sort by startDate ascending
//     upcomingEvents.sort(
//       (a, b) =>
//         new Date(a.startDate + " " + a.startTime) -
//         new Date(b.startDate + " " + b.startTime)
//     );

//     return res.status(200).json({
//       success: true,
//       totalCount: upcomingEvents.length,
//       events: upcomingEvents,
//     });
//   } catch (error) {
//     console.error("❌ Error fetching upcoming group events:", error);
//     return res.status(500).json({ error: "Failed to fetch upcoming group events" });
//   }
// };




export const getUpcomingGroupEvents = async (req, res) => {
  try {
    const { groupId } = req.params;
    const now = admin.firestore.Timestamp.now();

    // 1️⃣ Fetch event reference IDs under this group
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

    const eventIds = groupEventsSnapshot.docs.map((doc) => doc.id);

    // 2️⃣ Batch Firestore `in` queries (max 30 IDs per query)
    const chunkSize = 30;
    const eventChunks = [];
    for (let i = 0; i < eventIds.length; i += chunkSize) {
      eventChunks.push(eventIds.slice(i, i + chunkSize));
    }

    const eventSnapshots = await Promise.all(
      eventChunks.map((chunk) =>
        db.collection("Events")
          .where(admin.firestore.FieldPath.documentId(), "in", chunk)
          .get()
      )
    );

    // Flatten all event docs
    const allEventDocs = eventSnapshots.flatMap((snap) => snap.docs);

    // 3️⃣ Process and filter upcoming events
    const upcomingEvents = allEventDocs
      .map((doc) => {
        const data = doc.data();
        if (!data?.startDate) return null;

        const start = data.startDate.toDate();
        if (start.getTime() <= now.toMillis()) return null; // skip past events

        const end = data.endDate?.toDate?.();

        // Formatting helpers
        const fmtDate = (d) =>
          d?.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric",
            year: "numeric",
          }) ?? "";

        const buildRange = (s, e) => {
          if (!s && !e) return "";
          if (!s) return fmtDate(e);
          if (!e) return fmtDate(s);

          if (
            s.getFullYear() === e.getFullYear() &&
            s.getMonth() === e.getMonth() &&
            s.getDate() === e.getDate()
          ) {
            return fmtDate(s);
          }

          if (
            s.getMonth() === e.getMonth() &&
            s.getFullYear() === e.getFullYear()
          ) {
            const month = s.toLocaleDateString("en-US", { month: "short" });
            return `${month} ${s.getDate()}–${e.getDate()}, ${s.getFullYear()}`;
          }

          return `${fmtDate(s)} – ${fmtDate(e)}`;
        };

        return {
          id: doc.id,
          eventName: data.eventName || "",
          description: data.description || "",
          startAtISO: start.toISOString(),
          endAtISO: end ? end.toISOString() : null,
          dateRangeLabel: buildRange(start, end),
          venue: data.venue || "",
          capacity: data.capacity || 0,
          registrationFee: data.registrationFee || 0,
          attendeesCount: data.attendeesCount || 0,
          interestedCount: data.interestedCount || 0,
          coverImageUrl: data.coverImageUrl || "",
          createdBy: data.createdBy || "",
          createdDate: data.createdDate || "",
          updatedDate: data.updatedDate || "",
          groupId: data.groupId || "",
          status: data.status || "",
          visibility: data.visibility || "",
          rules: data.rules || "",
        };
      })
      .filter(Boolean) // remove nulls
      .sort((a, b) => new Date(a.startAtISO) - new Date(b.startAtISO));

    // 4️⃣ Send clean response
    return res.status(200).json({
      success: true,
      totalCount: upcomingEvents.length,
      events: upcomingEvents,
    });
  } catch (error) {
    console.error("❌ Error fetching upcoming group events:", error);
    return res
      .status(500)
      .json({ error: "Failed to fetch upcoming group events" });
  }
};




