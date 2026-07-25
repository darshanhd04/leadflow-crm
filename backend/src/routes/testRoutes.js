const express = require("express");
const router = express.Router();

const {
  protect,
  isAdmin,
} = require("../middleware/authMiddleware");

// Logged-in users
router.get("/profile", protect, (req, res) => {
  res.json({
    success: true,
    message: "Protected route accessed successfully",
    user: req.user,
  });
});

// Admin only
router.get("/admin", protect, isAdmin, (req, res) => {
  res.json({
    success: true,
    message: "Welcome Admin",
  });
});

module.exports = router;