const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getSummary,
  getStatusAnalytics,
  getSourceAnalytics,
  getMonthlyAnalytics,
} = require("../controllers/analyticsController");

// Dashboard Summary
router.get("/analytics/summary", protect, getSummary);

// Leads by Status
router.get("/analytics/status", protect, getStatusAnalytics);

// Leads by Source
router.get("/analytics/source", protect, getSourceAnalytics);

// Monthly Lead Trend
router.get("/analytics/monthly", protect, getMonthlyAnalytics);

module.exports = router;