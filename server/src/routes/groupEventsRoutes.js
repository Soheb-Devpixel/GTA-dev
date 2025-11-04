import express from "express";
import {
  getGroupEvents,
  getUpcomingGroupEvents,
} from "../controllers/groupEventsController.js";

const router = express.Router();

// GET /api/groups/:groupId/events → all events
router.get("/:groupId/events", getGroupEvents);

// GET /api/groups/:groupId/events/upcoming → upcoming events
router.get("/:groupId/events/upcoming", getUpcomingGroupEvents);

export default router;
