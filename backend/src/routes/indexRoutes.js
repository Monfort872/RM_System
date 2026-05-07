import express from "express";
import rentRoutes from "./rentRoutes.js";
import productRoutes from "./productRoutes.js";
import authRoutes from "./authRoutes.js";
import { protectRoute } from "../middleware/authMiddleware.js";

const route = express.Router();

//public routes
route.use("/auth", authRoutes);

//private routes
route.use(protectRoute);

route.use("/rent", rentRoutes);
route.use("/product", productRoutes);


export default route;