import express from "express";
import { sendOtp, verifyOtp } from "../controllers/otpgenratorController.js";

const router = express.Router();

router.route('/send-otp').post(sendOtp);
router.route('/verify-otp').post(verifyOtp);

export default router;