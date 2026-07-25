const Activity = require("../models/Activity");
const Lead = require("../models/Lead");

/* ==========================================
   Get Activities for a Lead
========================================== */
const getLeadActivities = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if lead exists
    const lead = await Lead.findById(id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    const activities = await Activity.find({ lead: id })
      .populate("user", "fullName email role")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (error) {
    console.error("Get Activities Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getLeadActivities,
};