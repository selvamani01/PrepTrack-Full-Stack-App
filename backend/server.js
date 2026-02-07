const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/authRoutes");
const recordRoutes = require("./routes/recordRoutes");   // 👈 NEW

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Connect Database
connectDB();

// Route Middleware
app.use("/api/auth", authRoutes);
app.use("/api/records", recordRoutes);   // 👈 NEW

// Test Route
app.get("/", (req, res) => {
  res.json({ message: "PrepTrack Backend Running" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});