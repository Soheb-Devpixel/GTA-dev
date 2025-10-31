import { db } from "../config/firebase.js";

/* -----------------------------
   GROUPS CONTROLLERS
------------------------------ */

// ✅ Get all groups
export const getAllGroups = async (_req, res) => {
  try {
    const snapshot = await db.collection("Groups").get();
    const groups = snapshot.docs.map(doc => ({
      groupId: doc.id,
      ...doc.data(),
    }));
    res.status(200).json(groups);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get single group by ID
export const getGroupById = async (req, res) => {
  console.log("came here")
  try {
    const { groupId } = req.params;
    const doc = await db.collection("Groups").doc(groupId).get();

    if (!doc.exists)
      return res.status(404).json({ message: "Group not found" });

    res.status(200).json({ groupId, ...doc.data() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Create a group (custom ID)
export const createGroup = async (req, res) => {
  try {
    const { groupId } = req.params;
    const groupRef = db.collection("Groups").doc(groupId);
    await groupRef.set({
      ...req.body,
      createdDate: req.body.createdDate || new Date().toISOString(),
    });

    res.status(201).json({
      message: "Group created successfully",
      groupId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Update group details
export const updateGroup = async (req, res) => {
  try {
    const { groupId } = req.params;
    await db.collection("Groups").doc(groupId).update(req.body);
    res.status(200).json({ message: "Group updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Delete a group
export const deleteGroup = async (req, res) => {
  try {
    const { groupId } = req.params;
    await db.collection("Groups").doc(groupId).delete();
    res.status(200).json({ message: "Group deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/* -----------------------------
   GROUP MEMBERS CONTROLLERS
------------------------------ */

// ✅ Get all members of a group
export const getGroupMembers = async (req, res) => {
  try {
    const { groupId } = req.params;
    const membersSnapshot = await db
      .collection("Groups")
      .doc(groupId)
      .collection("members")
      .get();

    const members = membersSnapshot.docs.map(doc => ({
      memberId: doc.id,
      ...doc.data(),
    }));

    res.status(200).json({ groupId, members });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Get single member details
export const getGroupMember = async (req, res) => {
  try {
    const { groupId, memberId } = req.params;
    const doc = await db
      .collection("Groups")
      .doc(groupId)
      .collection("members")
      .doc(memberId)
      .get();

    if (!doc.exists)
      return res.status(404).json({ message: "Member not found" });

    res.status(200).json({ groupId, memberId, ...doc.data() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Add a new member to group
export const addGroupMember = async (req, res) => {
  try {
    const { groupId, memberId } = req.params;
    const memberRef = db
      .collection("Groups")
      .doc(groupId)
      .collection("members")
      .doc(memberId);

    await memberRef.set({
      ...req.body,
      joinedDate: req.body.joinedDate || new Date().toISOString(),
    });

    res.status(201).json({
      message: "Member added successfully",
      memberId,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Update member info
export const updateGroupMember = async (req, res) => {
  try {
    const { groupId, memberId } = req.params;
    await db
      .collection("Groups")
      .doc(groupId)
      .collection("members")
      .doc(memberId)
      .update(req.body);

    res.status(200).json({ message: "Member updated successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Delete member from group
export const deleteGroupMember = async (req, res) => {
  try {
    const { groupId, memberId } = req.params;
    await db
      .collection("Groups")
      .doc(groupId)
      .collection("members")
      .doc(memberId)
      .delete();

    res.status(200).json({ message: "Member removed successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
