const express = require("express");

const dotenv = require("dotenv");
const databaseConnect = require("./config/databaseConfig");

const cors = require("cors");


//import the routes
const authRoutes = require("./routes/auth.routes.js");
const ApiError = require("./utils/ApiError.js");

//loading all the configurations in the process project
dotenv.config();

//initialize the server
const app = express();

databaseConnect();

const allowedOrigins = [
    "https://lurxena-learning-platform-website.vercel.app"
]

//enabling the cors
app.use(cors({
    origin: function (origin, callback) {

        console.log("Incoming Origin:", origin);
        console.log("Allowed Origins:", allowedOrigins);
        if (!origin || allowedOrigins.includes(origin)) {
            //callback function accepts two parameters Error and allow(boolean value)
            callback(null, true);
        } else {
            const error = new ApiError(403, "Not allowed by CORS");
            callback(error);
        }
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

//using middleware to parse the request data into json
app.use(express.json());

const port = process.env.port;

//mouth the API routes
app.use("/api/v1/auth", authRoutes);

//activate the server
app.listen(port, () => {
    console.log(`Server is working at port: ${port}`)
});

//default route
app.get('/', (req, res) => {
    res.send("Welcome to Lurxena Server");
});

//error handling middleware
app.use((err, req, res, next) => {
    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal Server Error"
    });
})