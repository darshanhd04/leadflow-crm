const express = require("express");

const router = express.Router();

const {
  getDashboardStats,
  getRecentActivities,
} = require("../controllers/dashboardController");

const { protect } = require("../middleware/authMiddleware");

// Dashboard Statistics
router.get("/dashboard/stats", protect, getDashboardStats);

// Recent Activities
router.get(
  "/dashboard/recent-activities",
  protect,
  getRecentActivities
);

module.exports = router;