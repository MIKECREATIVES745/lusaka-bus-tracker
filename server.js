const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { createServer } = require("http");
const { Server } = require("socket.io");

const Bus = require("./models/Bus");
const Stop = require("./models/Stop");

const app = express();
const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// Fallback in-memory storage if MongoDB is not available
let buses = {};
let stopsData = [
  // Central Lusaka
  { name: "UNZA", lat: -15.401, lng: 28.330 },
  { name: "Arcades", lat: -15.395, lng: 28.327 },
  { name: "Levy", lat: -15.387, lng: 28.323 },
  { name: "Town", lat: -15.416, lng: 28.287 },
  { name: "Independence", lat: -15.418, lng: 28.285 },
  { name: "Cairo", lat: -15.408, lng: 28.295 },
  { name: "Olympia", lat: -15.41, lng: 28.28 },
  { name: "Chelstone", lat: -15.38, lng: 28.31 },
  { name: "Woodlands", lat: -15.37, lng: 28.29 },
  { name: "Northmead", lat: -15.36, lng: 28.31 },
  { name: "Manda Hill", lat: -15.39, lng: 28.33 },
  { name: "Chilenje", lat: -15.43, lng: 28.34 },
  { name: "Avondale", lat: -15.42, lng: 28.31 },
  { name: "Roma", lat: -15.41, lng: 28.29 },
  { name: "Longacres", lat: -15.43, lng: 28.35 },
  { name: "Lilayi", lat: -15.5, lng: 28.25 },

  // Western Lusaka
  { name: "Kabulonga", lat: -15.428, lng: 28.354 },
  { name: "RhodesPark", lat: -15.403, lng: 28.308 },
  { name: "Libala", lat: -15.42, lng: 28.32 },
  { name: "Chamba Valley", lat: -15.44, lng: 28.36 },
  { name: "Kalundu", lat: -15.46, lng: 28.38 },
  { name: "Sunset", lat: -15.48, lng: 28.4 },

  // Eastern Lusaka
  { name: "Matero", lat: -15.45, lng: 28.35 },
  { name: "Chipata Compound", lat: -15.47, lng: 28.37 },
  { name: "George Compound", lat: -15.49, lng: 28.39 },
  { name: "John Laing", lat: -15.51, lng: 28.41 },
  { name: "Kalingalinga", lat: -15.53, lng: 28.43 },

  // Southern Lusaka
  { name: "Chelston", lat: -15.44, lng: 28.32 },
  { name: "Ridgeway", lat: -15.46, lng: 28.34 },
  { name: "Makeni", lat: -15.55, lng: 28.75 },
  { name: "Chilanga", lat: -15.58, lng: 28.28 },
  { name: "Kafue", lat: -15.77, lng: 28.18 },

  // Northern Lusaka
  { name: "Mass Media", lat: -15.35, lng: 28.32 },
  { name: "Kamwala", lat: -15.42, lng: 28.29 },
  { name: "Chainama", lat: -15.4, lng: 28.33 },
  { name: "State House", lat: -15.38, lng: 28.32 },
  { name: "Showgrounds", lat: -15.37, lng: 28.33 },

  // Industrial Areas
  { name: "Industrial Area", lat: -15.45, lng: 28.3 },
  { name: "Soweto Market", lat: -15.47, lng: 28.32 },
  { name: "New Soweto", lat: -15.49, lng: 28.34 },

  // University & Education
  { name: "University of Zambia", lat: -15.39, lng: 28.33 },
  { name: "Mulungushi University", lat: -15.4, lng: 28.35 },
  { name: "Evelyn Hone College", lat: -15.41, lng: 28.34 },

  // Markets & Commercial
  { name: "City Market", lat: -15.42, lng: 28.29 },
  { name: "Lusaka City Market", lat: -15.42, lng: 28.29 },
  { name: "Intercity Bus Terminal", lat: -15.39, lng: 28.31 },

  // Hospitals & Health
  { name: "University Teaching Hospital", lat: -15.4, lng: 28.32 },
  { name: "Lusaka Trust Hospital", lat: -15.38, lng: 28.3 },
  { name: "Chilenje Clinic", lat: -15.43, lng: 28.33 },

  // Additional stops
  { name: "Mumbwa Road", lat: -15.52, lng: 28.26 },
  { name: "Kabulonga Golf Club", lat: -15.43, lng: 28.36 },
  { name: "Palm Grove", lat: -15.45, lng: 28.38 },
  { name: "Villa Elizabetha", lat: -15.47, lng: 28.4 },
  { name: "Foxdale", lat: -15.49, lng: 28.42 }
];

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/bus-tracker", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => {
  console.log("Connected to MongoDB");
  seedStops();
}).catch(err => {
  console.error("MongoDB connection error:", err.message);
  console.log("Running without database - bus data will not persist");
  // Continue running without database
});

// Seed stops data
async function seedStops() {
  if (mongoose.connection.readyState !== 1) return; // Only seed if MongoDB is connected

  // Use the same comprehensive stops data
  const seedData = stopsData.map(stop => ({
    name: stop.name,
    lat: stop.lat,
    lng: stop.lng,
    routes: ["UNZA → Town"] // Default route for all stops
  }));

  for (const stopData of seedData) {
    await Stop.findOneAndUpdate(
      { name: stopData.name },
      stopData,
      { upsert: true, new: true }
    );
  }
  console.log("Stops seeded:", seedData.length, "stops");
}

// Driver sends GPS updates
app.post("/update-bus", async (req, res) => {
  try {
    const { busId, lat, lng } = req.body;

    if (mongoose.connection.readyState === 1) {
      // MongoDB is connected
      await Bus.findOneAndUpdate(
        { busId },
        { lat, lng, lastUpdated: new Date() },
        { upsert: true, new: true }
      );
    } else {
      // Fallback to in-memory
      buses[busId] = { lat, lng };
    }

    // Emit real-time update
    io.emit('busUpdate', { busId, lat, lng });

    res.send("Bus location updated");
  } catch (error) {
    console.error("Error updating bus:", error);
    res.status(500).send("Error updating bus location");
  }
});

// Passenger fetches bus locations
app.get("/buses", async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      // MongoDB is connected
      const busDocs = await Bus.find({});
      const busData = {};
      busDocs.forEach(bus => {
        busData[bus.busId] = { lat: bus.lat, lng: bus.lng };
      });
      res.json(busData);
    } else {
      // Fallback to in-memory
      res.json(buses);
    }
  } catch (error) {
    console.error("Error fetching buses:", error);
    res.status(500).json({ error: "Error fetching bus locations" });
  }
});

// Get all stops
app.get("/stops", async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      // MongoDB is connected
      const stops = await Stop.find({});
      res.json(stops);
    } else {
      // Fallback to in-memory
      res.json(stopsData);
    }
  } catch (error) {
    console.error("Error fetching stops:", error);
    res.status(500).json({ error: "Error fetching stops" });
  }
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log("Server running on port", PORT);
});

// WebSocket connection handling
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});