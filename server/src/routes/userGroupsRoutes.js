import express from "express";
import {
  getAllUserGroups,
  getGroupsByUser,
  getSingleUserGroup,
  addGroupForUser,
  updateUserGroup,
  deleteUserGroup,
  addMultipleUsersGroups,
  addUserRequestedGroups,
  getUserGroups,
  getRequestedGroups
} from "../controllers/userGroupsController.js";

const router = express.Router();

// 🔹 GET /api/userGroups/:userId/requested
router.get("/:userId/requested", getRequestedGroups);


router.get("/", getAllUserGroups);
router.get("/:userId",getUserGroups)
router.post("/userRequestsLoad", addUserRequestedGroups)
router.post("/userGroupsLoad", addMultipleUsersGroups)
// router.get("/:userId", getGroupsByUser);
router.get("/:userId/:groupId", getSingleUserGroup);
router.post("/:userId", addGroupForUser);
router.put("/:userId/:groupId", updateUserGroup);
router.delete("/:userId/:groupId", deleteUserGroup);

export default router;
