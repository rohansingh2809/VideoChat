const express = require("express");
const cors = require("cors");

const authMiddleware = require("./middleware/auth.middleware");
const authRoutes = require("./routes/auth.routes");

const app = express();

// Global middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

app.get("/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "Server is Running" });
});

app.get("/protected", authMiddleware, (req, res) => {
  res.json({
    message: "Access granted",
    user: req.user,
  });
});

module.exports = app;
