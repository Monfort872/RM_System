import express from "express";
import { register, login, logout } from "../controllers/authControllers.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const route = express.Router();

route.post("/register", register);
route.post("/login", login);
route.post("/logout", logout);

//private routes
route.use(protectRoute);

//route.put("/update", updateProfile);

export default route;