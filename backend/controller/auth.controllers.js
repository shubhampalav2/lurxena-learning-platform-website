const User = require("../models/User");
const OTP = require("../models/OTP");
const otpGenerator = require("otp-generator");
const { isValidEmail, isValidName, isValidNumber, isValidPassword } = require("../utils/validations");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const Profile = require("../models/Profile");
const ApiError = require("../utils/ApiError");

dotenv.config();

//Send OTP
async function sendOtpHandler(req, res) {
    //extract the email from request body
    const { email } = req.body;
    //validations
    if (!email || !isValidEmail(email)) {
        return res.status(400).json({
            success: false,
            message: "Please provide a valid email address."
        });
    }

    try {
        const userExists = await User.findOne({ email });
        console.log(userExists);
        if (userExists) {
            return res.status(400).json({
                success: false,
                message: "User alreadly present"
            });
        }
        const otp = otpGenerator.generate(6, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false
        });

        //generate the OTP and send the mail to the client
        await OTP.create({
            email,
            otp
        });
        return res.status(200).json({
            success: true,
            message: "OTP is send on the registered email"
        });
    }
    catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}


//Signup
async function signUpHandler(req, res) {
    try {
        //extract the data from req body
        const { firstName, lastName, email, password, mobileNumber, role, otp } = req.body;

        if (!email || !firstName || !lastName || !password || !mobileNumber || !role || !otp) {
            res.status(422).json({
                success: false,
                message: "All fields are required. Please provide all the mandatory details."
            });
        }
        if (!isValidEmail(email)) {
            return res.status(422).json({
                success: false,
                message: "Please provide valid email"
            });
        }
        if (!isValidName(firstName)) {
            return res.status(422).json({
                success: false,
                message: "Please provide valid firstName"
            });
        }
        if (!isValidName(lastName)) {
            return res.status(422).json({
                success: false,
                message: "Please provide valid lastName"
            });
        }
        if (!isValidNumber(mobileNumber)) {
            return res.status(422).json({
                success: false,
                message: "Please provide valid mobile number"
            });
        }
        if (!isValidPassword(password)) {
            return res.status(422).json({
                success: false,
                message: "Password must be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, and one special character."
            });
        }

        //verify whether user exists in the database or not
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({
                success: false,
                message: "User already registered"
            });
        }

        //Find the recent OTP from database and compare the OTP
        const recentOTP = await OTP.find({ email }).sort({ createdAt: -1 }).limit(1);
        if (recentOTP.length === 0) {
            return res.status(422).json({
                success: false,
                message: "OTP has expired"
            });
        }

        console.log("Recent otp ", recentOTP[0]);

        console.log("OTP ", otp);

        if (recentOTP[0].otp != otp) {
            return res.status(422).json({
                success: false,
                message: "Invalid OTP,Please enter correct OTP"
            });
        }

        //If OTP matched then store the data in database but hash the password
        const hashPassword = await bcrypt.hash(password, 10);

        const profile = await Profile.create({
            profession: null,
            gender: null,
            dateOfBirth: null,
            about: null
        });

        const user = await User.create({
            firstName,
            lastName,
            email,
            role,
            password: hashPassword,
            mobileNumber,
            additionalDetails: profile,
            image: `https://api.dicebear.com/11.x/initials/svg?seed=${firstName} ${lastName}`
        });

        const payload = {
            userId: user._id,
            email,
            role
        };

        const jwt_secret = process.env.jwt_secret;

        const token = jwt.sign(payload, jwt_secret, {
            "expiresIn": "8h"
        });

        return res.status(200).json({
            success: true,
            message: "User successfully registered to the lurxena website",
            authToken: token,
            user: {
                ...user.toObject(),
                additionalDetails: profile.toObject()
            }
        });
    }
    catch (err) {
        res.status(500).json({
            success: false,
            message: "Something Went Wrong"
        });
    }
}

//resend otp

async function resendOtpHandler(req, res) {
    try {
        //extract the email from request body
        const { email } = req.body;

        //validate the email
        if (!email) {
            return res.status(422).json({
                success: false,
                message: "Email is required"
            });
        }

        if (!isValidEmail(email)) {
            return res.status(422).json({
                success: false,
                message: "Please enter valid email address"
            });
        }

        //generate the otp
        const otp = otpGenerator.generate(6, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false
        });

        await OTP.create({
            email,
            otp
        });

        return res.status(200).json({
            success: true,
            message: "OTP successfully sent to the registered email"
        });
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: "Something went wrong"
        });
    }
}

async function loginHandler(req, res, next) {
    try {
        const { email, password, role } = req.body;

        //validate the role
        if (!role) {
            next(new ApiError(422, "User Role is Required"));
        }

        //validate the email and password
        if (!email || !password) {
            next(new ApiError(422, "Email and Password are mandatory fields."));
        }

        if (!isValidEmail(email)) {
            next(new ApiError(422, "Please enter valid email"));
        }

        if (!isValidPassword(password)) {
            next(new ApiError(422, "Please enter valid password of at least 8 length which contains at least one uppercase,one lowercase and special charaters"));
        }

        //search in database whether user exists in database or not
        const user = await User.findOne({ email });


        if (!user) {
            next(new ApiError(401, "No account found for the given email please check your email and try again"));
        }

        //Compare the user role with the role provided by client (frontend)
        if (user.role.toLowerCase() !== role?.toLowerCase()) {
            next(new ApiError(401, `Your are not authorized to access ${role} Role`));
        }

        const hashPassword = user.password;

        //compare the password
        const samePassword = await bcrypt.compare(password, hashPassword);

        if (!samePassword) {
            next(new ApiError(401, "Invalid password please enter correct password."))
        }

        //if password match then generate the OTP
        const otp = otpGenerator.generate(6, {
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false
        });

        //Save the OTP and this will trigger the mail to client
        await OTP.create({
            email,
            otp
        });

        return res.status(200).json({
            success: true,
            message: "An OTP has been sent to your registered email address."
        });

    }
    catch (err) {
        next(new ApiError(500, "Something Went Wrong"));
    }
}

async function verifyOtpHandler(req, res) {
    try {
        const { email, otp } = req.body;
        //validate the email and password
        if (!email || !otp) {
            return res.status(422).json({
                success: false,
                message: "Email and OTP are mandatory fields."
            });
        }

        if (!isValidEmail(email)) {
            return res.status(422).json({
                success: false,
                message: "Please enter valid email"
            });
        }

        //compare the OTP's for that find the recent OTP from database
        const recentOTP = await OTP.find({ email }).sort({ createdAt: -1 }).limit(1);

        if (recentOTP.length === 0) {
            return res.status(400).json({
                success: false,
                message: "OTP has expired,Please resend the OTP"
            });
        }

        if (recentOTP[0].otp != otp) {
            return res.status(422).json({
                success: false,
                message: "Please enter valid OTP"
            });
        }

        //After OTP match generate the jwt token

        const user = await User.findOne({ email }).populate("additionalDetails");
        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User doesn't exist in our system"
            });
        }

        //generate the jwt token

        const payload = {
            userId: user._id,
            email,
            role: user.role
        }

        const jwt_secret = process.env.jwt_secret;

        const token = jwt.sign(payload, jwt_secret, {
            "expiresIn": "8h"
        });

        return res.status(200).json({
            success: true,
            authToken: token,
            user,
            message: "Successfully Logged to the Lurxena Website"
        });
    }
    catch (err) {
        console.log("Error is ", err);
        return res.status(500).json({
            success: false,
            message: "Something Went Wrong"
        });
    }
}

//change password handler

module.exports = { sendOtpHandler, signUpHandler, resendOtpHandler, loginHandler, verifyOtpHandler };