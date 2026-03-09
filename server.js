const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

let buses = {};

// Driver sends GPS updates
app.post("/update-bus", (req, res) => {

  const { busId, lat, lng } = req.body;

  buses[busId] = { lat, lng };

  res.send("Bus location updated");

});

// Passenger fetches bus locations
app.get("/buses", (req, res) => {

  res.json(buses);

});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log("Server running on port", PORT);

});