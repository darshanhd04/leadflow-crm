const express = require("express");
const router = express.Router();

const { getLeadActivities } = require("../controllers/activityController");
const { protect } = require("../middleware/authMiddleware");

// GET /api/leads/:id/activities
router.get("/leads/:id/activities", protect, getLeadActivities);

module.exports = router;