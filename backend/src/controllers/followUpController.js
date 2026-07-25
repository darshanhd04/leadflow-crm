const Lead = require("../models/Lead");
const Activity = require("../models/Activity");

/* ==========================================
   Update Follow-up
========================================== */
const updateFollowUp = async (req, res) => {
  try {
    const { followUpDate, followUpNote } = req.body;

    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    lead.followUpDate = followUpDate;
    lead.followUpNote = followUpNote || "";
    lead.followUpStatus = "Pending";

    await lead.save();

    const activity = await Activity.create({
      lead: lead._id,
      user: req.user._id,
      action: "Follow-up Updated",
      details: `Follow-up scheduled for ${new Date(
        followUpDate
      ).toLocaleString()}`,
    });

    lead.activities.push(activity._id);
    await lead.save();

    res.status(200).json({
      success: true,
      message: "Follow-up updated successfully",
      lead,
    });
  } catch (error) {
    console.error("Update Follow-up Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ==========================================
   Mark Follow-up Completed
========================================== */
const completeFollowUp = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    lead.followUpStatus = "Completed";

    await lead.save();

    const activity = await Activity.create({
      lead: lead._id,
      user: req.user._id,
      action: "Follow-up Completed",
      details: "Follow-up marked as completed",
    });

    lead.activities.push(activity._id);
    await lead.save();

    res.status(200).json({
      success: true,
      message: "Follow-up completed successfully",
      lead,
    });
  } catch (error) {
    console.error("Complete Follow-up Error:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ==========================================
   Today's Follow-ups
========================================== */
const getTodayFollowUps = async (req, res) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    const leads = await Lead.find({
      followUpDate: {
        $gte: start,
        $lte: end,
      },
      followUpStatus: "Pending",
    })
      .populate("assignedTo", "fullName")
      .populate("createdBy", "fullName");

    res.status(200).json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ==========================================
   Upcoming Follow-ups
========================================== */
const getUpcomingFollowUps = async (req, res) => {
  try {
    const today = new Date();

    const leads = await Lead.find({
      followUpDate: {
        $gt: today,
      },
      followUpStatus: "Pending",
    })
      .sort({ followUpDate: 1 })
      .populate("assignedTo", "fullName")
      .populate("createdBy", "fullName");

    res.status(200).json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ==========================================
   Overdue Follow-ups
========================================== */
const getOverdueFollowUps = async (req, res) => {
  try {
    const today = new Date();

    const leads = await Lead.find({
      followUpDate: {
        $lt: today,
      },
      followUpStatus: "Pending",
    })
      .sort({ followUpDate: 1 })
      .populate("assignedTo", "fullName")
      .populate("createdBy", "fullName");

    res.status(200).json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  updateFollowUp,
  completeFollowUp,
  getTodayFollowUps,
  getUpcomingFollowUps,
  getOverdueFollowUps,
};