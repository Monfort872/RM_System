import express from "express";
import cors from "cors";
import { ENV } from "./src/lib/env.js";
import connectDB from "./src/lib/db.js";
import Routes from "./src/routes/indexRoutes.js";
import cookieParser from "cookie-parser";

// setting up 
const app = express();

//Middleware setup
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
app.use(cors({
    origin: ENV.CLIENT_URL,
    credentials: true,
}));
app.use(cookieParser());

//setting up routes
app.use("/api/app", Routes);

//Database Setup
connectDB()

// Server starter
app.listen(ENV.PORT, () => {
    console.log(`Server is running on port ${ENV.PORT}`);
});