const Lead = require("../models/Lead");
const Activity = require("../models/Activity");

/* ==========================================
   Dashboard Statistics
========================================== */
const getDashboardStats = async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();

    const newLeads = await Lead.countDocuments({
      status: "New",
    });

    const contacted = await Lead.countDocuments({
      status: "Contacted",
    });

    const qualified = await Lead.countDocuments({
      status: "Qualified",
    });

    const proposalSent = await Lead.countDocuments({
      status: "Proposal Sent",
    });

    const won = await Lead.countDocuments({
      status: "Won",
    });

    const lost = await Lead.countDocuments({
      status: "Lost",
    });

    return res.status(200).json({
      success: true,
      stats: {
        totalLeads,
        newLeads,
        contacted,
        qualified,
        proposalSent,
        won,
        lost,
      },
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

/* ==========================================
   Recent Activities
========================================== */
const getRecentActivities = async (req, res) => {
  try {
    const activities = await Activity.find()
      .populate("user", "fullName role")
      .populate("lead", "name company status")
      .sort({ createdAt: -1 })
      .limit(10);

    return res.status(200).json({
      success: true,
      count: activities.length,
      activities,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
  getRecentActivities,
};