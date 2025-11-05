import express from "express";
import {
  getAllGroups,
  createGroup,
  updateGroup,
  deleteGroup,
  getGroupMembers,
  getGroupMember,
  addGroupMember,
  updateGroupMember,
  deleteGroupMember,
  loadGroupsWithMembers,
  getGroupById,
  getGroupMembersByGroupId,
  fetchGroupPosts,
  fetchPostById,
} from "../controllers/groupsController.js";

const router = express.Router();

router.get("/:groupId/members",getGroupMembersByGroupId);

// 🧩 Fetch minimal group info (header)
router.get("/:groupId", getGroupById);
// ---- Groups ----
router.post("/groupsLoad", loadGroupsWithMembers)
router.get("/", getAllGroups);
// router.get("/:groupId/allInfo", getGroupById);
router.post("/:groupId", createGroup);
router.put("/:groupId", updateGroup);
router.delete("/:groupId", deleteGroup);


router.get("/:groupId/posts", fetchGroupPosts);

router.get("/post/:postId", fetchPostById);

// ---- Members ----
router.get("/:groupId/members", getGroupMembers);
router.get("/:groupId/members/:memberId", getGroupMember);
router.post("/:groupId/members/:memberId", addGroupMember);
router.put("/:groupId/members/:memberId", updateGroupMember);
router.delete("/:groupId/members/:memberId", deleteGroupMember);

export default router;
