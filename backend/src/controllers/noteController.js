const Note = require("../models/Note");
const Lead = require("../models/Lead");
const Activity = require("../models/Activity");

/* ==========================================
   Add Note
========================================== */
const addNote = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Note text is required",
      });
    }

    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    const note = await Note.create({
      lead: lead._id,
      user: req.user._id,
      text: text.trim(),
    });

    lead.notes.push(note._id);

    const activity = await Activity.create({
      lead: lead._id,
      user: req.user._id,
      action: "Note Added",
      details: text.trim(),
    });

    lead.activities.push(activity._id);

    await lead.save();

    return res.status(201).json({
      success: true,
      message: "Note added successfully",
      note,
    });

  } catch (error) {
    console.error("Add Note Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ==========================================
   Get Notes
========================================== */
const getNotes = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    const notes = await Note.find({
      lead: lead._id,
    })
      .populate("user", "fullName email role")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: notes.length,
      notes,
    });

  } catch (error) {
    console.error("Get Notes Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ==========================================
   Update Note
========================================== */
const updateNote = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Note text is required",
      });
    }

    const note = await Note.findById(req.params.noteId);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    note.text = text.trim();

    await note.save();

    await Activity.create({
      lead: note.lead,
      user: req.user._id,
      action: "Note Updated",
      details: text.trim(),
    });

    return res.status(200).json({
      success: true,
      message: "Note updated successfully",
      note,
    });

  } catch (error) {
    console.error("Update Note Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ==========================================
   Delete Note
========================================== */
const deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.noteId);

    if (!note) {
      return res.status(404).json({
        success: false,
        message: "Note not found",
      });
    }

    await Lead.findByIdAndUpdate(note.lead, {
      $pull: {
        notes: note._id,
      },
    });

    await Activity.create({
      lead: note.lead,
      user: req.user._id,
      action: "Note Deleted",
      details: note.text,
    });

    await Note.findByIdAndDelete(note._id);

    return res.status(200).json({
      success: true,
      message: "Note deleted successfully",
    });

  } catch (error) {
    console.error("Delete Note Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  addNote,
  getNotes,
  updateNote,
  deleteNote,
};