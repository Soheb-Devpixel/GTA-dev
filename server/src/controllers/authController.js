import { db } from "../config/firebase.js";
import { generateOTP } from "../utils/generateOTP.js";
import transporter from "../utils/mailTransporter.js";

/**
 * @desc Send OTP to email and store in Firestore
 * @route POST /api/auth/send-otp
 */
export const sendOtp = async (req, res) => {
    console.log("🚀 Received request to send OTP:", req.body);
  try {
    const { email, fullName } = req.body;

    if (!email) {
      return res.status(400).json({ success: false, message: "Email is required" });
    }

    const otp = generateOTP();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes

    console.log(`🔐 Generated OTP ${otp} for ${email}, expires at ${new Date(expiresAt).toISOString()}`);

    // Store OTP in Firestore
    const otpRef = db.collection("pendingOtps").doc(email);
    await otpRef.set({
      email,
      otp,
      expiresAt,
      verified: false,
      createdAt: new Date().toISOString(),
    });


    // Send OTP via email
    await transporter.sendMail({
      from: `"GTA App" <${process.env.SMTP_EMAIL}>`,
      to: email,
      subject: "Your GTA Verification Code",
      text: `Hi ${fullName || ""}, your verification code is ${otp}. It expires in 5 minutes.`,
    });

    console.log(`📧 Sent OTP ${otp} to ${email}`);
    return res.status(200).json({ success: true, message: "OTP sent successfully" });
  } catch (error) {
    console.error("❌ Error sending OTP:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc Verify OTP and clear it from Firestore
 * @route POST /api/auth/verify-otp
 */
export const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ success: false, message: "Email and OTP are required" });
    }

    const otpDoc = await db.collection("pendingOtps").doc(email).get();

    if (!otpDoc.exists) {
      return res.status(404).json({ success: false, message: "OTP not found or already verified." });
    }

    const data = otpDoc.data();

    if (Date.now() > data.expiresAt) {
      await db.collection("pendingOtps").doc(email).delete();
      return res.status(400).json({ success: false, message: "OTP expired. Please request a new one." });
    }

    if (data.otp !== otp) {
      return res.status(400).json({ success: false, message: "Invalid OTP." });
    }

    // Valid OTP → delete it
    await db.collection("pendingOtps").doc(email).delete();

    console.log(`✅ OTP verified and deleted for ${email}`);
    return res.status(200).json({ success: true, message: "OTP verified successfully" });
  } catch (error) {
    console.error("❌ Error verifying OTP:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};
