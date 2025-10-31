// src/routes/eventRoutes.js
import express from "express";
import {
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  getEventAttendees,
  addEventAttendee,
  removeEventAttendee,
  getUpcomingEvents,
  searchEvents,
} from "../controllers/eventController.js";

const router = express.Router();

// list
router.get("/", getAllEvents);
router.get("/upcoming", getUpcomingEvents);
router.get("/search", searchEvents);

// one
router.get("/:eventId", getEventById);

// create / update / delete
router.post("/", createEvent);
router.put("/:eventId", updateEvent);
router.delete("/:eventId", deleteEvent);

// attendees
router.get("/:eventId/attendees", getEventAttendees);
router.post("/:eventId/attendees", addEventAttendee);
router.delete("/:eventId/attendees/:userId", removeEventAttendee);

export default router;
