const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
dotenv.config();
const secretKey = process.env.jwt_secret;

//authentication verification
exports.isAuthenticated = async (req, res, next) => {
    try {
        //extract the token from request header
        const token = req?.headers?.authorization;
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token is required"
            });
        }
        //validate the token
        const userDetails = jwt.verify(token, secretKey);
        //saving the details in request
        req.user = userDetails;
        //invoke the next middleware
        next();
    }
    catch (err) {
        return res.status(401).json({
            success: false,
            message: "Token is Invalid"
        });
    }
}
//checking isStudent
exports.isStudent = async (req, res, next) => {
    try {
        const role = req?.user?.role;
        if (role?.toLowerCase() !== "student") {
            res.status(401).json({
                success: false,
                message: "You are not authorized to access these protected Student route"
            });
        }
        next();
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: "Something Went Wrong while verifying the Student role"
        });
    }
}

//isInstructor
exports.isInstructor = async (req, res, next) => {
    try {
        const role = req?.user?.role;
        if (role?.toLowerCase() !== "instructor") {
            res.status(401).json({
                success: false,
                message: "You are not authorized to access these protected Instructor route"
            });
        }
        next();
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: "Something Went Wrong while verifying the Instructor role"
        });
    }
}

//isAdmin
exports.isAdmin = async (req, res, next) => {
    try {
        const role = req?.user?.role;
        if (role?.toLowerCase() !== "admin") {
            res.status(401).json({
                success: false,
                message: "You are not authorized to access these protected Admin route"
            });
        }
        next();
    }
    catch (err) {
        return res.status(500).json({
            success: false,
            message: "Something Went Wrong while verifying the Admin role"
        });
    }
}