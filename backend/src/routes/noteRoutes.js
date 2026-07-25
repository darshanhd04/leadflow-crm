const express = require("express");
const router = express.Router();

const {
  addNote,
  getNotes,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");

const { protect } = require("../middleware/authMiddleware");

/* ==========================================
   Notes Routes
========================================== */

// Add Note
router.post("/leads/:id/notes", protect, addNote);

// Get Notes
router.get("/leads/:id/notes", protect, getNotes);

// Update Note
router.put("/notes/:noteId", protect, updateNote);

// Delete Note
router.delete("/notes/:noteId", protect, deleteNote);

module.exports = router;