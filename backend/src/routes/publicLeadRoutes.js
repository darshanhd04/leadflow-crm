const express = require("express");
const router = express.Router();

const {
  createPublicLead,
} = require("../controllers/publicLeadController");

// Public Lead Submission
router.post("/public/leads", createPublicLead);

module.exports = router;