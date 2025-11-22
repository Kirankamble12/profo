import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from 'dotenv';
import userRouter from "./routes/userRoute.js";
import { log } from './log.js';

dotenv.config();

// App config
const app = express();
app.use(express.json());
const port = process.env.PORT || 4000;
log("Test log: server.js started");

// Log every request
app.use((req, res, next) => {
    log(`Request: ${req.method} ${req.url}`);
    next();
});

// Middleware
//app.use(express.json());
app.use(cors());

// MongoDB Atlas connection
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log("MongoDB Atlas connected"))
    .catch((err) => console.error("MongoDB connection error:", err));

// API endpoints
app.get("/", (req, res) => {
    log('Home route accessed');
    res.send("API is working fine");
});

// User routes
app.use("/api", userRouter);

// Start the server
app.listen(port, () => console.log(` Server started on port ${port}`));