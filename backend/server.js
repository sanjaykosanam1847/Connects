
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();

require("dotenv").config();

// Middleware
app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require("./routes/authRoutes");
const placementRoutes = require("./routes/placementRoutes");

// Authentication routes
app.use("/api/auth", authRoutes);

// Placement routes
app.use("/api/placements", placementRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Campus Connects Backend!");
});

// MongoDB connection
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected Successfully");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Database connection failed:", error.message);
    }
};

connectDB();
