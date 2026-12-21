const mongoose = require("mongoose");

const emailSender = require("../utils/mailSender");

const fs = require("fs");
const path = require("path");

const htmlPath = path.join(
    __dirname,
    "../templates/welcomeEmail.html"
);


//Create a User Schema
const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: ["Student", "Instructor", "Admin"],
        required: true
    },
    mobileNumber: {
        type: String,
        required: true
    },
    additionalDetails: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Profile"
    },
    courses: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Course"
        }
    ],
    courseProgress: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "CourseProgress"
        }
    ],
    image: {
        type: String
    },
    token: {
        type: String
    },
    expiryTime: {
        type: Date
    }
});

userSchema.pre('save', function () {
    this.wasNew = this.isNew;
});

userSchema.post('save', async function (doc) {
    if (this.wasNew) {
        const title = "Welcome to Lurnexa – Your Learning Journey Starts Here!";
        let html = fs.readFileSync(htmlPath, "utf-8");
        html = html.replace("{{firstName}}", doc.firstName);
        const info = await emailSender(doc.email, title, html);
    }
});

module.exports = mongoose.model("User", userSchema);