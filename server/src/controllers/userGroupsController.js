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
