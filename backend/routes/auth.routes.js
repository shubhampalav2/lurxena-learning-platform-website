const express = require("express");

const router = express.Router();

const { sendOtpHandler, signUpHandler, resendOtpHandler, loginHandler, verifyOtpHandler } = require("../controller/auth.controllers.js");

const { otpEmailLimiter, verifyOtpEmailLimiter } = require("../middlewares/rateLimiter");
const { resetPasswordToken, resetPassword } = require("../controller/resetPassword.js");
//Defining all the auth routes
router.post("/send-otp", otpEmailLimiter, sendOtpHandler);

router.post("/signup", verifyOtpEmailLimiter, signUpHandler);

router.post("/resend-otp", otpEmailLimiter, resendOtpHandler);

router.post("/login", otpEmailLimiter, loginHandler);

router.post("/verify-otp", verifyOtpEmailLimiter, verifyOtpHandler);

router.post("/forget-password-link", resetPasswordToken);

router.post("/reset-password", resetPassword);

module.exports = router;