const mongoose = require("mongoose");
const emailSender = require("../utils/mailSender");

const otpSchema = new mongoose.Schema({
    otp: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now(),
        expires: 5 * 60
    }
});

async function sendVerificationEmail(email, otp) {
    try {
        const mailResponse = await emailSender(email, 'Verify Your Email Address – Lurxena', otp);
        console.log("Email Sent Successfully");
        console.log(mailResponse);
    }
    catch (err) {
        console.log("Error recieved while sending the email");
        console.log(err);
    }
}

otpSchema.pre('save', function (next) {
    sendVerificationEmail(this.email, this.otp);
    next();
});

module.exports = mongoose.model("OTP", otpSchema);