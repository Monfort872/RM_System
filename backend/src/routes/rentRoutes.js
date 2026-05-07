import express from "express";

const route = express.Router();

route.post("/add", (req, res) => {
    res.send("Adding a new rent");
});
route.delete("/remove", (req, res) => {
    res.send("Removing a rent");
});
route.get("/all", (req, res) => {
    res.send("Getting all rents");
})
route.get("/:id", (req, res) => {
    res.send("Getting a single rent");
})
//route.put("/:id/update", (req, res) => {
//    res.send("Updating a rent");
//})

export default route;