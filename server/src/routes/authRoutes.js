
import express from "express";
import { sendOtp, verifyOtp } from "../controllers/authController.js";

const router = express.Router();
console.log("🚀 Setting up auth routes");

router.post("/sendotp",sendOtp);
router.post("/verifyotp",verifyOtp );

export default router;
