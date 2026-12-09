const express = require("express");

const router = express.Router();

const { sendOtpHandler, signUpHandler, resendOtpHandler, loginHandler, verifyOtpHandler } = require("../controller/auth.controllers.js");

//Defining all the auth routes
router.post("/send-otp", sendOtpHandler);

router.post("/signup", signUpHandler);

router.post("/resend-otp", resendOtpHandler);

router.post("/login", loginHandler);

router.post("/verify-otp", verifyOtpHandler);

module.exports = router;