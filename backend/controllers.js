const EVENTS = require("./data/events.js");

 // gets all events +
const getAllEvents = (req, res) => {
  return res.json({
    status: "success",
    statusCode: 200,
    data: EVENTS,
  });
};

// create a new event
 const createEvent = (req, res) => {
  const { title, description, date, location, price } = req.body;
  if (!title || !description || !date || !location || !price) {
    return res.status(400).json({
      status: "error",
      statusCode: 400,
      message: "Missing required fields",
    });
  }
  const newEvent = {
    id: EVENTS.length + 1,
    title,
    description,
    date,
    location,
    price,
  };
  EVENTS.push(newEvent);
  return res.status(201).json({
    status: "new evebnt created",
    statusCode: 201,
    data: newEvent,
  });
 };

 const deleteEvent = (req, res) => {
  const eventId = parseInt(req.params.id);
  const eventIndex = EVENTS.findIndex((event) => event.id === eventId);

  if (eventIndex === -1) {
    return res.status(404).json({
      status: "error",
      statusCode: 404,
      message: "Event not found",
    });
  }

  EVENTS.splice(eventIndex, 1);
  return res.json({
    status: "success",
    statusCode: 200,
    message: "Event deleted successfully",
  });
 };

const updateEvent = (req, res) => {
  const eventId = parseInt(req.params.id);
  const eventIndex = EVENTS.findIndex(event => event.id === eventId);

  if (eventIndex === -1) {
    return res.status(404).json({
      status: "error",
      statusCode: 404,
      message: "Event not found",
    });
  }

  const { title, description, date, location, price } = req.body;

  if (
    !title?.trim() ||
    !description?.trim() ||
    !date ||
    !location?.trim() ||
    price === undefined
  ) {
    return res.status(400).json({
      status: "error",
      statusCode: 400,
      message: "All fields (title, description, date, location, price) are required",
    });
  }

  if (typeof price !== "number" || price < 0) {
    return res.status(400).json({
      status: "error",
      statusCode: 400,
      message: "Price must be a non-negative number",
    });
  }

  EVENTS[eventIndex] = {
    ...EVENTS[eventIndex],
    title,
    description,
    date,
    location,
    price,
  };

  return res.status(200).json({
    status: "success",
    statusCode: 200,
    data: EVENTS[eventIndex],
  });
};


module.exports = {
  getAllEvents,
  createEvent,
  deleteEvent,
  updateEvent
};
