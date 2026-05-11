import jwt from "jsonwebtoken";
import { ENV } from "../lib/env.js";
import User from "../models/User.js";

export const protectRoute = async (req, res, next) => {

    const token = req.cookies.JWT_TOKEN;
    if (!token) {
        return res.status(403).json({ message: "Unauthorized access - Missing token" });
    }

    try {

        const decodedToken = jwt.verify(token, ENV.JWT_SECRET);
        if (!decodedToken) {
            return res.status(401).json({ message: "Unathorized access - Invalid token" })
        }

        const user = await User.findById(decodedToken.userId).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" })
        }

        req.user = user;
        next();
    } catch (error) {
        res.status(500).json({ message: "Internal server error", error: error.message });
    }
}