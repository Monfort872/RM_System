import express from "express";
import { addProduct, removeProduct, getAllProduct, getProduct } from "../controllers/productControllers.js";

const route = express.Router();

route.post('/add', addProduct);
route.delete('/remove', removeProduct);
route.get('/get-product', getProduct);
route.get('/get-all-product', getAllProduct);
//route.put("/:id/update", (req, res) => {
//    res.send("Updating a Product");
//})

export default route;
