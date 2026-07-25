const Lead = require("../models/Lead");
const User = require("../models/User");
const Activity = require("../models/Activity");

/* ==========================================
   Create Lead
========================================== */
const createLead = async (req, res) => {
  try {
    const { name, email, phone, company, source } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, Email and Phone are required.",
      });
    }

    const lead = await Lead.create({
      name,
      email,
      phone,
      company,
      source,
      createdBy: req.user._id,
    });

    await Activity.create({
      lead: lead._id,
      user: req.user._id,
      action: "Lead Created",
      details: "New lead created",
    });

    res.status(201).json({
      success: true,
      message: "Lead created successfully",
      lead,
    });
  } catch (err) {
    console.error("Create Lead Error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ==========================================
   Get All Leads (Search + Filter + Sort)
========================================== */
const getAllLeads = async (req, res) => {
  try {
    const {
      search,
      status,
      source,
      sort,
    } = req.query;

    let query = {};

    // Search
    if (search) {
      query.$or = [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },
        {
          email: {
            $regex: search,
            $options: "i",
          },
        },
        {
          phone: {
            $regex: search,
            $options: "i",
          },
        },
        {
          company: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // Status Filter
    if (status && status !== "All") {
      query.status = status;
    }

    // Source Filter
    if (source && source !== "All") {
      query.source = source;
    }

    let sortOption = {
      createdAt: -1,
    };

    switch (sort) {
      case "oldest":
        sortOption = { createdAt: 1 };
        break;

      case "nameAsc":
        sortOption = { name: 1 };
        break;

      case "nameDesc":
        sortOption = { name: -1 };
        break;

      default:
        sortOption = { createdAt: -1 };
    }

    const leads = await Lead.find(query)
      .populate("createdBy", "fullName email role")
      .populate("assignedTo", "fullName email role")
      .sort(sortOption);

    res.status(200).json({
      success: true,
      count: leads.length,
      leads,
    });
  } catch (err) {
    console.error("Get Leads Error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ==========================================
   Get Lead By ID
========================================== */
const getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id)
      .populate("createdBy", "fullName email role")
      .populate("assignedTo", "fullName email role");

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    res.status(200).json({
      success: true,
      lead,
    });
  } catch (err) {
    console.error("Get Lead Error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ==========================================
   Update Lead
========================================== */
const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    await Activity.create({
      lead: lead._id,
      user: req.user._id,
      action: "Lead Updated",
      details: "Lead details updated",
    });

    res.status(200).json({
      success: true,
      message: "Lead updated successfully",
      lead,
    });
  } catch (err) {
    console.error("Update Lead Error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ==========================================
   Delete Lead
========================================== */
const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    await Activity.create({
      lead: lead._id,
      user: req.user._id,
      action: "Lead Deleted",
      details: "Lead deleted",
    });

    await Lead.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Lead deleted successfully",
    });
  } catch (err) {
    console.error("Delete Lead Error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

/* ==========================================
   Assign Lead
========================================== */
const assignLead = async (req, res) => {
  try {
    const { assignedTo } = req.body;

    if (!assignedTo) {
      return res.status(400).json({
        success: false,
        message: "assignedTo is required",
      });
    }

    const user = await User.findById(assignedTo);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Assigned user not found",
      });
    }

    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: "Lead not found",
      });
    }

    lead.assignedTo = assignedTo;
    await lead.save();

    await Activity.create({
      lead: lead._id,
      user: req.user._id,
      action: "Lead Assigned",
      details: `Assigned to ${user.fullName}`,
    });

    res.status(200).json({
      success: true,
      message: "Lead assigned successfully",
      lead,
    });
  } catch (err) {
    console.error("Assign Lead Error:", err);

    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  createLead,
  getAllLeads,
  getLeadById,
  updateLead,
  deleteLead,
  assignLead,
};