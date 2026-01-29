const express = require("express");
const {getAllEvents,createEvent,deleteEvent,updateEvent } = require("./controllers.js");
const router = express.Router();

router.get("/events", getAllEvents);
router.post("/addevent", createEvent);
router.delete("/deleteEvent/:id", deleteEvent);
router.put("/updateEvent/:id", updateEvent);

module.exports = router;
