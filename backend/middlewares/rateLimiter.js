
const { rateLimit, ipKeyGenerator } = require("express-rate-limit");

const createEmailRateLimiter = (limit, windowMinutes, message) => {
    return rateLimit({
        windowMs: windowMinutes * 60 * 1000,
        limit,

        keyGenerator: (req) => {
            const email = req.body.email?.trim().toLowerCase();

            // Fallback when email is missing
            if (!email) {
                return `ip:${ipKeyGenerator(req.ip)}`;
            }

            return `email:${email}`;
        },

        standardHeaders: "draft-8",
        legacyHeaders: false,

        handler: (req, res) => {
            return res.status(429).json({
                success: false,
                message
            });
        }
    });
};

// OTP generation and resend share the same quota
const otpEmailLimiter = createEmailRateLimiter(
    5,
    15,
    "Too many OTP requests for this email. Please try again after 15 minutes."
);

// OTP verification
const verifyOtpEmailLimiter = createEmailRateLimiter(
    5,
    10,
    "Too many OTP verification attempts. Please try again after 10 minutes."
);

module.exports = {
    otpEmailLimiter,
    verifyOtpEmailLimiter
};
