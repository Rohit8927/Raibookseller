
const express = require("express");

//Frontend (React) ko backend se connect karne ke liye.
const cors = require("cors");

const cookieParser = require("cookie-parser");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// Test Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Rai Book Seller Backend is Running 🚀",
  });
});

module.exports = app;