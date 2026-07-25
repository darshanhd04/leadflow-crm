const express = require("express");

const router = express.Router();

// Correct import
const { protect } = require("../middleware/authMiddleware");

const {
  updateFollowUp,
  completeFollowUp,
  getTodayFollowUps,
  getUpcomingFollowUps,
  getOverdueFollowUps,
} = require("../controllers/followUpController");

// Update follow-up
router.put(
  "/leads/:id/follow-up",
  protect,
  updateFollowUp
);

// Mark follow-up completed
router.patch(
  "/followups/:id/complete",
  protect,
  completeFollowUp
);

// Today's follow-ups
router.get(
  "/followups/today",
  protect,
  getTodayFollowUps
);

// Upcoming follow-ups
router.get(
  "/followups/upcoming",
  protect,
  getUpcomingFollowUps
);

// Overdue follow-ups
router.get(
  "/followups/overdue",
  protect,
  getOverdueFollowUps
);

module.exports = router;