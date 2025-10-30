// import express from "express";
// import { register, login } from "../controllers/authController.js";

// const router = express.Router();

// router.post("/register", register);
// router.post("/login", login);

// export default router;
import express from "express";
import { signupSendOtp } from "../controllers/authController.js";

const router = express.Router();

router.post("/signup", signupSendOtp); // Step 1

export default router;
