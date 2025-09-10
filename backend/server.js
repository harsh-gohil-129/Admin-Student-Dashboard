// Main server entry point
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Import API routes
const authRoutes = require("./routes/auth");
const studentRoutes = require("./routes/students");
const profileRoutes = require("./routes/profile");

// Global middleware
app.use(
  cors({
    origin: ["http://localhost:3000", "http://127.0.0.1:3000"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);
app.use(express.json());

// MongoDB connection
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Atlas Connected: ${conn.connection.host}`);
    console.log(`Database: ${conn.connection.name}`);
  } catch (error) {
    console.error("MongoDB Atlas connection error:", error.message);
    if (error.name === "MongoNetworkError") {
      console.error(
        "Network error - check your internet connection and Atlas cluster status"
      );
    } else if (error.name === "MongooseServerSelectionError") {
      console.error(
        "Server selection error - check your connection string and network access"
      );
    } else if (error.message.includes("authentication failed")) {
      console.error("Authentication failed - check your username and password");
    }
    process.exit(1);
  }
};
connectDB();
mongoose.connection.on("connected", () => {
  console.log("Mongoose connected to MongoDB Atlas");
});
mongoose.connection.on("error", (err) => {
  console.error("Mongoose connection error:", err);
});
mongoose.connection.on("disconnected", () => {
  console.log("Mongoose disconnected from MongoDB Atlas");
});
process.on("SIGINT", async () => {
  await mongoose.connection.close();
  console.log("MongoDB Atlas connection closed through app termination");
  process.exit(0);
});

// Models, middleware, and validation are modularized in their respective folders

// Health Check
app.get("/api/health", (req, res) => {
  res.json({
    message: "MERN Auth API is running",
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/profile", profileRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something went wrong!" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

//
