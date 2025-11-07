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
  getRequestedGroups,
  getNotJoinedGroups,
  getUserSavedEvents,
  getRegisteredEvents,
  toggleFavoriteGroup,
  getFavoriteStatus,
  getUserEventFlags,
  saveUserEvent,
  deleteUserEvent

} from "../controllers/userGroupsController.js";

const router = express.Router();
router.get("/notjoined", getNotJoinedGroups);

// 🔹 GET /api/userGroups/:userId/requested
router.get("/:userId/requested", getRequestedGroups);


router.get("/", getAllUserGroups);
router.get("/:userId",getUserGroups)
router.post("/userRequestsLoad", addUserRequestedGroups)
router.post("/userGroupsLoad", addMultipleUsersGroups)
// router.get("/:userId", getGroupsByUser);
// router.get("/:userId/Groups/:groupId", getSingleUserGroup);
router.post("/:userId", addGroupForUser);
router.put("/:userId/:groupId", updateUserGroup);
router.delete("/:userId/:groupId", deleteUserGroup);


//GET User Events
router.get("/:userId/getmyevents", getRegisteredEvents);
router.get("/:userId/getsavedevents",getUserSavedEvents);
router.get("/:userId/Events/getusereventflags",  getUserEventFlags);


//POST User saved events
router.post("/:userId/Events/:eventId",saveUserEvent);

//Delete User saved events
router.delete("/:userId/Events/:eventId",deleteUserEvent);

router.get("/:userId/:groupId/favorite", getFavoriteStatus);
router.patch("/:userId/:groupId/favorite", toggleFavoriteGroup);



export default router;
