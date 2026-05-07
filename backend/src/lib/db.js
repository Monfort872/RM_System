import mongoose from "mongoose";
import { ENV } from "./env.js";

const { MONGODB_URI } = ENV;

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(MONGODB_URI);

        if (conn) {
            return console.log('MongoDB Database Connected: ', mongoose.connection.name);
        }
    } catch (error) {
        console.log("Error occurred while connecting to database", error);
    }
};

export default connectDB;