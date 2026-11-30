const mongoose = require("mongoose");

const courseVideo = new mongoose.Schema({
    duration: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    videoUrl: {
        type: String,
        required: true
    }

});

module.exports = mongoose.model("CourseVideo", courseVideo);