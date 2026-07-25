const Lead = require("../models/Lead");

// Dashboard Summary
const getSummary = async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();

    const newLeads = await Lead.countDocuments({
      status: "New",
    });

    const qualified = await Lead.countDocuments({
      status: "Qualified",
    });

    const lostLeads = await Lead.countDocuments({
      status: "Lost",
    });

    res.json({
      success: true,
      totalLeads,
      newLeads,
      qualified,
      lostLeads,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch summary.",
    });
  }
};

// Leads by Status
const getStatusAnalytics = async (req, res) => {
  try {
    const data = await Lead.aggregate([
      {
        $group: {
          _id: "$status",
          count: { $sum: 1 },
        },
      },
      {
        $sort: {
          count: -1,
        },
      },
    ]);

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch status analytics.",
    });
  }
};

// Leads by Source
const getSourceAnalytics = async (req, res) => {
  try {
    const data = await Lead.aggregate([
      {
        $group: {
          _id: "$source",
          count: { $sum: 1 },
        },
      },
      {
        $sort: {
          count: -1,
        },
      },
    ]);

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch source analytics.",
    });
  }
};

// Monthly Trend
const getMonthlyAnalytics = async (req, res) => {
  try {
    const data = await Lead.aggregate([
      {
        $group: {
          _id: {
            month: {
              $month: "$createdAt",
            },
          },
          count: {
            $sum: 1,
          },
        },
      },
      {
        $sort: {
          "_id.month": 1,
        },
      },
    ]);

    const months = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];

    const formatted = data.map((item) => ({
      month: months[item._id.month - 1],
      count: item.count,
    }));

    res.json({
      success: true,
      data: formatted,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch monthly analytics.",
    });
  }
};

module.exports = {
  getSummary,
  getStatusAnalytics,
  getSourceAnalytics,
  getMonthlyAnalytics,
};