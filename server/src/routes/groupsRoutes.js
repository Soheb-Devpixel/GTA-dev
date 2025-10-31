import express from "express";
import {
  getAllGroups,
  getGroupById,
  createGroup,
  updateGroup,
  deleteGroup,
  getGroupMembers,
  getGroupMember,
  addGroupMember,
  updateGroupMember,
  deleteGroupMember,
} from "../controllers/groupsController.js";

const router = express.Router();

// ---- Groups ----
router.get("/", getAllGroups);
router.get("/:groupId", getGroupById);
router.post("/:groupId", createGroup);
router.put("/:groupId", updateGroup);
router.delete("/:groupId", deleteGroup);

// ---- Members ----
router.get("/:groupId/members", getGroupMembers);
router.get("/:groupId/members/:memberId", getGroupMember);
router.post("/:groupId/members/:memberId", addGroupMember);
router.put("/:groupId/members/:memberId", updateGroupMember);
router.delete("/:groupId/members/:memberId", deleteGroupMember);

export default router;
