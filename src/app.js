require("dotenv").config();
const express = require("express");
const cors = require("cors");

const sequelize = require("./config/db");

const app = express();
// Middlewares
app.use(express.json());
app.use(cors());

// Health Check Route (optional but recommended)
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Server is running 🚀" });
});

// Routes
app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/users", require("./routes/user.routes"));
app.use("/api/posts", require("./routes/post.routes"));

// Static folder
app.use("/uploads", express.static("uploads"));

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

module.exports = app;
