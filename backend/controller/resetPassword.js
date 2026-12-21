const User = require("../models/User");
const { isValidPassword, isValidEmail } = require("../utils/validations");
const mailSender = require("../utils/mailSender");
const path = require("path");
const fs = require("fs");
const htmlPath = path.join(__dirname, "../templates/resetPassword.html");
const bcrypt = require('bcrypt');

//reset password token link
exports.resetPasswordToken = async (req, res) => {
    try {
        //extract the email from req body
        const email = req?.body?.email;

        //validations
        if (!email) {
            return res.status(422).json({
                success: false,
                message: "Email is Required"
            });
        }

        if (!isValidEmail(email)) {
            return res.status(422).json({
                success: false,
                message: "Please enter valid email ID"
            });
        }

        //Verify user exists on the basics of email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "No account found with this email address. Please check your email and try again."
            });
        }

        //generate token and add the token and expiry to user model
        const token = crypto.randomUUID();
        await User.findOneAndUpdate({ email }, {
            token,
            expiryTime: Date.now() + 15 * 60 * 100
        }, { new: true });
        //create the url and send the mail to the user to reset password
        const url = `https://lurxena-learning-platform-website.vercel.app/reset-password/${token}`;
        const title = "Reset Your Lurnexa Password – Password Reset Request";
        let html = fs.readFileSync(htmlPath, "utf-8");
        html = html.replace("{{firstName}}", user.firstName);
        html = html.replace("{{lastName}}", user.lastName);
        html = html.replaceAll("{{resetPasswordLink}}", url);
        await mailSender(email, title, html);
        //return response
        return res.status(200).json({
            success: true,
            message: "Password reset link has been sent successfully to your registered email address."
        });
    }
    catch (err) {
        console.log("Error is ", err);
        return res.status(500).json({
            success: false,
            message: "Something went wrong try again"
        });
    }
}

//reset password
exports.resetPassword = async (req, res) => {
    try {
        //extract the new password,conform password and token from request body
        const { newPassword, conformPassword, token } = req.body;
        //validations

        if (!token) {
            return res.status(422).json({
                success: false,
                message: "Reset Token is required"
            });
        }

        if (!newPassword || !conformPassword) {
            return res.status(422).json({
                success: false,
                message: "New Password and Conform Password is required"
            });
        }

        if (!isValidPassword(newPassword) || !isValidPassword(conformPassword)) {
            return res.status(422).json({
                success: false,
                message: "Please enter valid password of at least 8 characters which contains special characters,uppercase and lowercase letters,numbers"
            })
        }

        //compare and match new password and conform password
        if (newPassword !== conformPassword) {
            return res.status(422).json({
                success: false,
                message: "New Password and Conform Password doesn't match"
            });
        }

        //fetch user details from token
        const user = await User.findOne({ token });

        if (!user) {
            return res.status(422).json({
                success: false,
                message: "Token is invalid"
            });
        }

        //Check Token expiry
        if (user.expiryTime < Date.now()) {
            return res.status(401).json({
                success: false,
                message: "Reset Password Link is expired please generate new link"
            });
        }
        //hash the password and save in database
        const hashPassword = await bcrypt.hash(newPassword, 10);

        await User.findOneAndUpdate({ email: user.email }, {
            password: hashPassword
        });

        return res.status(200).json({
            success: true,
            message: "Password updated successfully"
        });
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: "Something Went Wrong,Please try again after few minutes"
        });
    }
}