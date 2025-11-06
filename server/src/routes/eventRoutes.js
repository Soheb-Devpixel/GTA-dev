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
  loadEventsWithAttendees,
  loadUserEvents,
  getProgramSchedule,
  getDailySchedule,
  getProgramSpeakers
} from "../controllers/eventController.js";

const router = express.Router();

router.post("/eventsLoad",loadEventsWithAttendees)
router.post("/userEventsLoad",loadUserEvents)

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

// program schedule
router.get("/:eventId/programschedule", getProgramSchedule);
router.get("/:eventId/programschedule/:programId", getDailySchedule);
router.get("/:eventId/programschedule/:programId/speakers", getProgramSpeakers);
export default router;
