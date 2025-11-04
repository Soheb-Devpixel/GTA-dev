// src/app.js
import express from "express";
import cors from "cors";
import morgan from "morgan";

import usersRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import userGroupsRoutes from "./routes/userGroupsRoutes.js";
import groupsRoutes from "./routes/groupsRoutes.js";
import eventsRoutes from "./routes/eventRoutes.js";
import charityRoutes from "./routes/charityRoutes.js";
import postsRoutes from "./routes/postRoutes.js"
import groupEventsRoutes from "./routes/groupEventsRoutes.js";




const app = express();

// ========== GLOBAL MIDDLEWARES ==========
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// ========== BASE ROUTE ==========
app.get("/", (req, res) => {
  res.json({
    message: "🌍 GTA API is running successfully with Realtime Database!",
    endpoints: {
      test: "/test-db",
      auth: "/api/auth",
    },
  });
});

// ========== ROUTES ==========
app.use("/api/auth", authRoutes);
app.use("/api/users", usersRoutes);
app.use("/api/userGroups", userGroupsRoutes)
app.use("/api/groups", groupsRoutes)
app.use("/api/events", eventsRoutes);
app.use("/api/charity", charityRoutes);
app.use("/api/posts", postsRoutes)
app.use("/api/groupsEvents", groupEventsRoutes);
// ========== EXPORT ==========
export default app;
