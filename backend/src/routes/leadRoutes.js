const express = require("express");
const router = express.Router();

const leadController = require("../controllers/leadController");
const authMiddleware = require("../middleware/authMiddleware");

console.log("Lead Controller:", leadController);
console.log("Auth Middleware:", authMiddleware);

const {
  createLead,
  getAllLeads,
  getLeadById,
  updateLead,
  deleteLead,
  assignLead,
} = leadController;

const {
  protect,
  isAdmin,
} = authMiddleware;

// Create Lead
router.post("/", protect, createLead);

// Get All Leads
router.get("/", protect, getAllLeads);

// Get Lead By ID
router.get("/:id", protect, getLeadById);

// Update Lead
router.put("/:id", protect, updateLead);

// Assign Lead
router.put("/:id/assign", protect, isAdmin, assignLead);

// Delete Lead
router.delete("/:id", protect, isAdmin, deleteLead);

module.exports = router;