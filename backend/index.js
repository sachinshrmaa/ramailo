// impoprt the pakages
const express = require("express");
const routes = require("./routes.js");
const cors = require("cors");

//create an express app
const app = express();
const PORT = 3000;
app.use(cors());
app.use(express.json());

// use the routes
app.use("/", routes);

// listen on a port
app.listen(PORT, () => {
   console.log(`Server running on http://localhost:${PORT}`);
});
