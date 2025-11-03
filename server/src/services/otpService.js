import db from "../config/firebase.js";
import transporter from "../utils/mailTransporter.js";
import { generateOTP } from "../utils/generateOTP.js";

const COLLECTION = "emailOtps";

export const sendOtpToEmail = async (email) => {
  const otp = generateOTP();

  // Store OTP in Firestore
  await db.collection(COLLECTION).doc(email).set({
    otp,
    createdAt: new Date(),
  });

  // Send OTP via email
  await transporter.sendMail({
    from: `"GTA Verification" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: "Your GTA Verification Code",
    html: `<div style="font-family:sans-serif">
             <h2>Verification Code</h2>
             <p style="font-size:20px"><b>${otp}</b></p>
             <p>This code will expire in 5 minutes.</p>
           </div>`,
  });

  return { success: true, message: "OTP sent successfully" };
};

export const verifyOtpFromEmail = async (email, otp) => {
  const docRef = db.collection(COLLECTION).doc(email);
  const doc = await docRef.get();

  if (!doc.exists) return { success: false, message: "No OTP found for this email" };

  const data = doc.data();
  const createdAt = data.createdAt.toDate ? data.createdAt.toDate() : data.createdAt;
  const diffMs = Date.now() - createdAt.getTime();

  // Expired OTP
  if (diffMs > 5 * 60 * 1000) {
    await docRef.delete();
    return { success: false, message: "OTP expired" };
  }

  // Invalid OTP
  if (data.otp !== otp) return { success: false, message: "Invalid OTP" };

  // ✅ Valid OTP — delete it immediately
  await docRef.delete();
  return { success: true, message: "OTP verified successfully" };
};
