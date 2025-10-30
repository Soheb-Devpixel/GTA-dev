import { db } from "../config/firebase.js";
import { generateOTP } from "../utils/generateOTP.js";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";
import twilio from "twilio";

// (optional) configure Twilio for SMS
const twilioClient = twilio(
  process.env.TWILIO_ACCOUNT_SID || "",
  process.env.TWILIO_AUTH_TOKEN || ""
);

// (optional) configure nodemailer for email
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.SMTP_EMAIL,
    pass: process.env.SMTP_PASSWORD,
  },
});

// export const signupSendOtp = async (req, res) => {
//   console.log("came here")

//   try {
//     const { email, phone, password } = req.body;

//     if (!email && !phone)
//       return res.status(400).json({ error: "Email or phone required" });
//     if (!password)
//       return res.status(400).json({ error: "Password required" });

//     // hash password early so we can store it safely
//     const hashedPassword = await bcrypt.hash(password, 10);
//     const otp = generateOTP();

//     // store a temporary record
//     const tempRef = db.collection("pendingSignups");
//     const newDoc = await tempRef.add({
//       email: email || null,
//       phone: phone || null,
//       password: hashedPassword,
//       otp,
//       createdAt: new Date().toISOString(),
//       verified: false,
//     });

//     // send OTP (mock or real)
//     if (email) {
//       await transporter.sendMail({
//         from: `"GTA App" <${process.env.SMTP_EMAIL}>`,
//         to: email,
//         subject: "GTA Verification Code",
//         text: `Your verification code is ${otp}`,
//       });
//       console.log(`📧 Sent OTP ${otp} to email ${email}`);
//     } else if (phone) {
//       if (process.env.TWILIO_PHONE_NUMBER) {
//         await twilioClient.messages.create({
//           from: process.env.TWILIO_PHONE_NUMBER,
//           to: phone,
//           body: `Your GTA verification code is ${otp}`,
//         });
//       }
//       console.log(`📱 Sent OTP ${otp} to phone ${phone}`);
//     }

//     res.status(200).json({
//       message: "OTP sent successfully.",
//       tempUserId: newDoc.id,
//       via: email ? "email" : "phone",
//     });
//   } catch (err) {
//     console.error("Signup send OTP error:", err);
//     res.status(500).json({ error: err.message });
//   }
// };




export const signupSendOtp  = async (req, res) => {
  try {
    // sample data you want to store
    const testData = {
      message: "Hello Firestore!",
      createdAt: new Date().toISOString(),
    };

    // create or add new document in 'testCollection'
    await db.collection("testCollection").add(testData);

    res.status(200).json({ success: true, message: "Data added successfully!" });
  } catch (error) {
    console.error("❌ Firestore error:", error);
    res.status(500).json({ error: error.message });
  }
};
