// src/app.js
import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import { db } from "./config/firebase.js"; // ✅ db = admin.database()

import "./config/firebase.js"; // Firebase init
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

// ========== GLOBAL MIDDLEWARES ==========
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

// ========== TEST CONNECTION (Realtime DB) ==========
app.get("/test-db", async (req, res) => {
  try {
    const ref = db.ref("test").push();
    await ref.set({
      message: "✅ Hello from Realtime Database",
      timestamp: Date.now(),
    });

    console.log("✅ Test data written to Realtime DB");
    res.json({ success: true, id: ref.key });
  } catch (err) {
    console.error("❌ Realtime DB test failed:", err);
    res.status(500).json({ error: err.message });
  }
});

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

// ========== EXPORT ==========
export default app;
