import express from "express";
import {
  getAllUserGroups,
  getGroupsByUser,
  getSingleUserGroup,
  addGroupForUser,
  updateUserGroup,
  deleteUserGroup,
  addMultipleUsersGroups,
  addUserRequestedGroups
} from "../controllers/userGroupsController.js";

const router = express.Router();

router.get("/", getAllUserGroups);
router.post("/userRequestsLoad", addUserRequestedGroups)
router.post("/userGroupsLoad", addMultipleUsersGroups)
router.get("/:userId", getGroupsByUser);
router.get("/:userId/:groupId", getSingleUserGroup);
router.post("/:userId", addGroupForUser);
router.put("/:userId/:groupId", updateUserGroup);
router.delete("/:userId/:groupId", deleteUserGroup);

export default router;
