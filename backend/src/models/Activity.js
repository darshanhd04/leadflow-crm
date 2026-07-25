const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    // Lead associated with the activity
    lead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lead",
      required: true,
      index: true,
    },

    // User who performed the action
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // Activity type
    action: {
      type: String,
      required: true,
      enum: [
        "Lead Created",
        "Lead Updated",
        "Lead Assigned",
        "Lead Deleted",
        "Status Changed",
        "Note Added",
        "Follow-up Updated",
        "Follow-up Scheduled",
        "Follow-up Completed",
      ],
    },


    // Additional information
    details: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster lead activity retrieval
activitySchema.index({ lead: 1, createdAt: -1 });

module.exports = mongoose.model("Activity", activitySchema);