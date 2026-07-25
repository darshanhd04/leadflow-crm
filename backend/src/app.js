const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

// Import Routes
const authRoutes = require("./routes/authRoutes");
const testRoutes = require("./routes/testRoutes");
const leadRoutes = require("./routes/leadRoutes");
const noteRoutes = require("./routes/noteRoutes");
const activityRoutes = require("./routes/activityRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const followUpRoutes = require("./routes/followUpRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const publicLeadRoutes = require("./routes/publicLeadRoutes"); // NEW

const app = express();

/* ==========================================
   Global Middlewares
========================================== */

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));

/* ==========================================
   Home Route
========================================== */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 Welcome to LeadFlow CRM API",
  });
});

/* ==========================================
   API Routes
========================================== */

// Authentication Routes
app.use("/api/auth", authRoutes);

// Test Routes
app.use("/api/test", testRoutes);

// Lead Management Routes
app.use("/api/leads", leadRoutes);

// Public Lead Capture (No Authentication Required)
app.use("/api", publicLeadRoutes);

// Notes Routes
app.use("/api", noteRoutes);

// Activity Routes
app.use("/api", activityRoutes);

// Dashboard Routes
app.use("/api", dashboardRoutes);

// Follow-up Routes
app.use("/api", followUpRoutes);

// Analytics Routes
app.use("/api", analyticsRoutes);

/* ==========================================
   404 Route
========================================== */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

/* ==========================================
   Global Error Handler
========================================== */

app.use((err, req, res, next) => {
  console.error("Server Error:", err);

  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

module.exports = app;