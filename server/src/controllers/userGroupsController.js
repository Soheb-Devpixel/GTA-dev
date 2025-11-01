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
