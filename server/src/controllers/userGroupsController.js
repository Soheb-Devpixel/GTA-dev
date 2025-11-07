import { db } from "../config/firebase.js";

// 🔹 Get all user–group relationships
export const getAllUserGroups = async (_req, res) => {
  try {
    const usersSnap = await db.collection("UserGroups").get();
    const result = [];

    for (const userDoc of usersSnap.docs) {
      const groupsSnap = await userDoc.ref.collection("Groups").get();
      const groups = groupsSnap.docs.map(g => ({
        groupId: g.id,
        ...g.data(),
      }));
      result.push({ userId: userDoc.id, groups });
    }

    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 Get all groups for one user
export const getGroupsByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const snap = await db.collection("UserGroups").doc(userId)
      .collection("Groups").get();

    const groups = snap.docs.map(g => ({ groupId: g.id, ...g.data() }));
    res.status(200).json({ userId, groups });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 Get one group record
export const getSingleUserGroup = async (req, res) => {
  try {
    const { userId, groupId } = req.params;
    const doc = await db.collection("UserGroups").doc(userId)
      .collection("Groups").doc(groupId).get();

    if (!doc.exists) return res.status(404).json({ error: "Group not found" });
    res.status(200).json({ userId, groupId, ...doc.data() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 Add a group for a user
export const addGroupForUser = async (req, res) => {
  try {
    const { userId } = req.params;
    const data = req.body;   // { joinedDate, status, groupId? }
    let docRef;

    if (data.groupId) {
      docRef = db.collection("UserGroups").doc(userId)
        .collection("Groups").doc(data.groupId);
      await docRef.set({
        joinedDate: data.joinedDate || new Date().toISOString(),
        status: data.status || "active",
      });
    } else {
      docRef = await db.collection("UserGroups").doc(userId)
        .collection("Groups").add({
          joinedDate: data.joinedDate || new Date().toISOString(),
          status: data.status || "active",
        });
    }

    res.status(201).json({ message: "Group added successfully", id: docRef.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 Update a user–group document
export const updateUserGroup = async (req, res) => {
  try {
    const { userId, groupId } = req.params;
    await db.collection("UserGroups").doc(userId)
      .collection("Groups").doc(groupId).update(req.body);
    res.status(200).json({ message: "Group updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔹 Add multiple users and their groups
export const addMultipleUsersGroups = async (req, res) => {
  try {
    const { users } = req.body;

    if (!Array.isArray(users) || users.length === 0) {
      return res.status(400).json({ error: "Users array is required" });
    }

    const batch = db.batch();

    users.forEach(user => {
      if (!user.userId || !Array.isArray(user.groups)) return;

      // 1️⃣ Create the user document first (even if empty)
      const userDocRef = db.collection("UserGroups").doc(user.userId);
      batch.set(
        userDocRef,
        {
          createdAt: new Date().toISOString(),
          totalGroups: user.groups.length,
        },
        { merge: true } // safe if doc already exists
      );

      // 2️⃣ Add all groups under that user
      const userGroupsRef = userDocRef.collection("Groups");

      user.groups.forEach(group => {
        const groupRef = userGroupsRef.doc(group.groupId || db.collection("_").doc().id);
        batch.set(groupRef, {
          joinedDate: group.joinedDate || new Date().toISOString(),
          status: group.status || "active",
          favorate: group.favorate || false,
        });
      });
    });

    await batch.commit();

    res.status(201).json({ message: "✅ Users and their groups added successfully" });
  } catch (err) {
    console.error("❌ Error adding users and groups:", err);
    res.status(500).json({ error: err.message });
  }
};



// 🔹 Delete a user–group document
export const deleteUserGroup = async (req, res) => {
  try {
    const { userId, groupId } = req.params;
    await db.collection("UserGroups").doc(userId)
      .collection("Groups").doc(groupId).delete();
    res.status(200).json({ message: "Group removed from user" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};




// 🔹 Bulk insert requested groups for each user
export const addUserRequestedGroups = async (req, res) => {
  try {
    const { users } = req.body;

    if (!Array.isArray(users) || users.length === 0) {
      return res.status(400).json({ error: "Users array is required" });
    }

    const batch = db.batch();

    for (const user of users) {
      if (!user.userId || !Array.isArray(user.requestedGroups)) continue;

      const userRef = db.collection("UserGroups").doc(user.userId);

      // ensure user doc exists
      batch.set(
        userRef,
        {
          createdAt: user.createdAt || new Date().toISOString(),
          totalGroups: user.totalGroups || 0,
        },
        { merge: true }
      );

      // create subcollection: RequestedGroups
      const requestedGroupsRef = userRef.collection("RequestedGroups");

      for (const reqGroup of user.requestedGroups) {
        const groupRef = requestedGroupsRef.doc(reqGroup.groupId);

        batch.set(groupRef, {
          approvedBy: reqGroup.approvedBy || "admin",
          requestedDate: reqGroup.requestedDate || new Date().toISOString(),
          status: reqGroup.status || "pending",
        });
      }
    }

    await batch.commit();

    res.status(201).json({ message: "✅ Requested groups added successfully for users" });
  } catch (err) {
    console.error("❌ Error adding requested groups:", err);
    res.status(500).json({ error: err.message });
  }
};




// ✅ GET /api/userGroups/:userId
// export const getUserGroups = async (req, res) => {
//   const { userId } = req.params;

//   try {
//     const userGroupsRef = db.collection("UserGroups").doc(userId);

//     // 1️⃣ Fetch joined groups
//     const joinedGroupsSnap = await userGroupsRef.collection("Groups").get();
//     const joinedGroups = [];

//     for (const doc of joinedGroupsSnap.docs) {
//       const groupData = doc.data();
//       const groupRef = await db.collection("Groups").doc(doc.id).get();
     

//       if (groupRef.exists) {
//         const groupInfo = groupRef.data();
//         joinedGroups.push({
//           groupId: doc.id,
//           groupName: groupInfo.groupName || "Unnamed Group",
//           groupImageUrl: groupInfo.groupImageUrl || "",
//           favorite: groupData.favorite,
//         });
//       }
//     }

//     // 2️⃣ Fetch requested groups
//     const requestedGroupsSnap = await userGroupsRef.collection("RequestedGroups").get();
//     const requestedGroups = [];

//     for (const doc of requestedGroupsSnap.docs) {
//       const groupRef = await db.collection("Groups").doc(doc.id).get();

//       if (groupRef.exists) {
//         const groupInfo = groupRef.data();
//         requestedGroups.push({
//           groupId: doc.id,
//           groupName: groupInfo.groupName || "Unnamed Group",
//           groupImageUrl: groupInfo.groupImageUrl || "",
//         });
//       }
//     }

//     joinedGroups
//     return res.status(200).json({
//       success: true,
//       userId,
//       joinedGroups,
//       requestedGroups,
//     });
//   } catch (error) {
//     console.error("❌ Error fetching user groups:", error);
//     res.status(500).json({ success: false, message: "Internal server error" });
//   }
// };
export const getUserGroups = async (req, res) => {
  const { userId } = req.params;

  try {
    const userGroupsRef = db.collection("UserGroups").doc(userId);

    // 🔹 Fetch joined groups only
    const joinedGroupsSnap = await userGroupsRef.collection("Groups").get();
    const joinedGroups = [];

    for (const doc of joinedGroupsSnap.docs) {
      const groupData = doc.data();
      const groupRef = await db.collection("Groups").doc(doc.id).get();

      if (groupRef.exists) {
        const groupInfo = groupRef.data();
        joinedGroups.push({
          groupId: doc.id,
          groupName: groupInfo.groupName || "Unnamed Group",
          groupImageUrl: groupInfo.groupImageUrl || "",
          favorite: groupData.favorite ?? false,
          groupMemberscount: groupInfo.membersCount || 0,
          grouopEventscount: groupInfo.eventsCount || 0,
          groupVisibility: groupInfo.visibility || "public",
        });
      }
    }

    // ✅ Return only joined groups
    return res.status(200).json({
      success: true,
      userId,
      joinedGroups,
    });
  } catch (error) {
    console.error("❌ Error fetching user groups:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};





// ✅ Get requested groups (pending, accepted, rejected)
export const getRequestedGroups = async (req, res) => {
  try {
    const { userId } = req.params;
    
    const userRef = db.collection("UserGroups").doc(userId);
    const requestedRef = userRef.collection("RequestedGroups");

    const snapshot = await requestedRef.get();

    if (snapshot.empty) {
      return res.status(200).json({
        success: true,
        userId,
        requestedGroups: { accepted: [], pending: [], rejected: [] },
      });
    }

    // Separate arrays for each status
    const accepted = [];
    const pending = [];
    const rejected = [];

    for (const doc of snapshot.docs) {
      const data = doc.data();
      const groupId = doc.id;
      const status = data.status?.toLowerCase();

      // fetch the main group info
      const groupDoc = await db.collection("Groups").doc(groupId).get();
      const groupData = groupDoc.exists ? groupDoc.data() : null;

      const groupInfo = {
        groupId,
        groupName: groupData?.groupName || "Unknown Group",
        groupImageUrl: groupData?.groupImageUrl || "",
        groupMemberscount: groupData?.membersCount || 0,
        grouopEventscount: groupData?.eventsCount || 0,
        groupVisibility: groupData?.visibility 
      };

      if (status === "accepted") accepted.push(groupInfo);
      else if (status === "requested") pending.push(groupInfo);
      else if (status === "rejected") rejected.push(groupInfo);
    }
    console.log(pending)

    res.status(200).json({
      success: true,
      userId,
      requestedGroups: {
        accepted,
        pending,
        rejected,
      },
    });
  } catch (error) {
    console.error("❌ Error fetching requested groups:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch requested groups",
    });
  }
};

import admin from "firebase-admin";
// const db = admin.firestore();

/**
 * GET /api/userGroups/notjoined?userId=<uid>
 * Returns all groups the user is NOT part of and has NOT requested to join
 */
export const getNotJoinedGroups = async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) {
      return res.status(400).json({ success: false, message: "userId is required" });
    }
   

    // 1️⃣ Get all group IDs user already joined
    const joinedSnap = await db
      .collection("UserGroups")
      .doc(userId)
      .collection("Groups")
      .get();

    const joinedGroupIds = joinedSnap.docs.map((doc) => doc.id);

    // 2️⃣ Get all group IDs user has requested to join
    const requestedSnap = await db
      .collection("UserGroups")
      .doc(userId)
      .collection("RequestedGroups")
      .get();

    const requestedGroupIds = requestedSnap.docs.map((doc) => doc.id);

    // Combine to exclude both joined + requested
    const excludedIds = [...joinedGroupIds, ...requestedGroupIds];

    // 3️⃣ Fetch all groups
    const groupsSnap = await db.collection("Groups").get();
    if (groupsSnap.empty) {
      return res.status(200).json({
        success: true,
        userId,
        groups: [],
      });
    }

    // 4️⃣ Filter out already joined/requested ones
    const notJoinedGroups = groupsSnap.docs
      .filter((doc) => !excludedIds.includes(doc.id))
      .map((doc) => ({
        groupId: doc.id,
        ...doc.data(),
      }));

    // ✅ Send result
    return res.status(200).json({
      success: true,
      userId,
      total: notJoinedGroups.length,
      groups: notJoinedGroups,
    });
  } catch (error) {
    console.error("❌ Error in getNotJoinedGroups:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch not joined groups",
      error: error.message,
    });
  }
};


export const getRegisteredEvents = async (req, res) => {
  try {
    const { userId } = req.params;

    // 1️⃣ Query all events where isregistered == true
    const registeredSnap = await db
      .collection("UserGroups")
      .doc(userId)
      .collection("Events")
      .where("isregistered", "==", true)
      .get();

    // 2️⃣ Handle empty result
    if (registeredSnap.empty) {
      return res.status(200).json({ count: 0, events: [] });
    }

    // 3️⃣ Build document references for main Events collection
    const eventRefs = registeredSnap.docs.map((doc) =>
      db.collection("Events").doc(doc.id)
    );

    // 4️⃣ Fetch all event documents in one RPC call
    const eventDocs = await db.getAll(...eventRefs);

    // 5️⃣ Filter valid docs and merge data
    const events = eventDocs
      .filter((d) => d.exists)
      .map((d) => ({
        id: d.id,
        ...d.data(),
      }));

    // 6️⃣ Send response
    return res.status(200).json({
      count: events.length,
      events,
    });
  } catch (err) {
    console.error("getRegisteredEvents error:", err);
    return res
      .status(500)
      .json({ message: "Internal Server Error", error: err.message });
  }
};


// ✅ Get events where issaved == true
export const getUserSavedEvents = async (req, res) => {
  try {
    const { userId } = req.params;

    // 1️⃣ Fetch saved event references from the user's subcollection
    const savedSnap = await db
      .collection("UserGroups")
      .doc(userId)
      .collection("Events")
      .where("issaved", "==", true)
      .get();

    if (savedSnap.empty) {
      return res.status(200).json({ count: 0, events: [] });
    }

    // 2️⃣ Build document references for all matching Events
    const eventRefs = savedSnap.docs.map((doc) =>
      db.collection("Events").doc(doc.id)
    );

    // 3️⃣ Fetch all documents in one RPC call (super fast)
    const eventDocs = await db.getAll(...eventRefs);

    // 4️⃣ Extract valid docs
    const events = eventDocs
      .filter((d) => d.exists)
      .map((d) => ({
        id: d.id,
        ...d.data(),
      }));

    // 5️⃣ Respond with data
    return res.status(200).json({
      count: events.length,
      events,
    });
  } catch (err) {
    console.error("🔥 getUserSavedEvents error:", err);
    return res
      .status(500)
      .json({ message: "Internal Server Error", error: err.message });
  }
};


// ✅ Toggle favorite status for a user's group
export const toggleFavoriteGroup = async (req, res) => {
  try {
    const { userId, groupId } = req.params;
    const { favorite } = req.body; // true or false

    if (favorite === undefined) {
      return res.status(400).json({ success: false, message: "favorite field required" });
    }

    const groupRef = db
      .collection("UserGroups")
      .doc(userId)
      .collection("Groups")
      .doc(groupId);

    const docSnap = await groupRef.get();
    if (!docSnap.exists) {
      return res.status(404).json({ success: false, message: "Group not found for this user" });
    }

    await groupRef.update({ favorite });

    return res.status(200).json({
      success: true,
      message: `Favorite status updated to ${favorite}`,
      groupId,
      userId,
    });
  } catch (error) {
    console.error("❌ Error toggling favorite:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};


export const getFavoriteStatus = async (req, res) => {
  try {
    const { userId, groupId } = req.params;

    if (!userId || !groupId) {
      return res.status(400).json({
        success: false,
        message: "userId and groupId are required",
      });
    }

    const groupRef = db
      .collection("UserGroups")
      .doc(userId)
      .collection("Groups")
      .doc(groupId);

    const docSnap = await groupRef.get();

    if (!docSnap.exists) {
      return res.status(404).json({
        success: false,
        message: "Group not found for this user",
      });
    }

    const data = docSnap.data();
    const isFavorite = data.favorite ?? false;

    return res.status(200).json({
      success: true,
      userId,
      groupId,
      isFavorite,
    });
  } catch (error) {
    console.error("❌ Error fetching favorite status:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch favorite status",
      error: error.message,
    });
  }
};


export const saveUserEvent = async (req, res) => {
  const { userId, eventId } = req.params;

  if (!userId || !eventId) {
    return res.status(400).json({ message: "Missing userId or eventId" });
  }

  try {
    const eventRef = db
      .collection("UserGroups")
      .doc(userId)
      .collection("Events")
      .doc(eventId);

    await eventRef.set(
      {
        issaved: true,
      },
      { merge: true } // ✅ ensures we don't overwrite other fields
    );

    return res.status(200).json({
      success: true,
      message: `Event '${eventId}' marked as saved for user '${userId}'.`,
    });
  } catch (error) {
    console.error("❌ Error saving user event:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};

/**
 * ✅ DELETE /:userId/Events/:eventId
 * Deletes the specific event document
 */
export const deleteUserEvent = async (req, res) => {
  const { userId, eventId } = req.params;

  if (!userId || !eventId) {
    return res.status(400).json({ message: "Missing userId or eventId" });
  }

  try {
    const eventRef = db
      .collection("UserGroups")
      .doc(userId)
      .collection("Events")
      .doc(eventId);

    const docSnap = await eventRef.get();
    if (!docSnap.exists) {
      return res.status(404).json({ message: "Event not found." });
    }

    await eventRef.delete();

    return res.status(200).json({
      success: true,
      message: `Event '${eventId}' deleted successfully for user '${userId}'.`,
    });
  } catch (error) {
    console.error("❌ Error deleting user event:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
export const getUserEventFlags = async (req, res) => {
  try {
    const { userId } = req.params;

    // 1️⃣ Fetch user's event subcollection
    const eventsSnap = await db
      .collection("UserGroups")
      .doc(userId)
      .collection("Events")
      .get();

    if (eventsSnap.empty) {
      return res.status(200).json({
        count: 0,
        events: [],
      });
    }

    // 2️⃣ Map docs into structured array
    const events = eventsSnap.docs.map((doc) => {
      const data = doc.data();
      return {
        eventId: doc.id,
        isSaved: data.issaved === true,
        isRegistered: data.isregistered === true,
      };
    });

    // 3️⃣ Respond with clean, consistent structure
    return res.status(200).json({
      count: events.length,
      events,
    });
  } catch (err) {
    console.error("🔥 getUserEventFlags error:", err);
    return res.status(500).json({
      message: "Internal Server Error",
      error: err.message,
    });
  }
};




