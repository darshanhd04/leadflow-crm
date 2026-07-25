const Lead = require("../models/Lead");

const createPublicLead = async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      company,
      source,
      message,
    } = req.body;

    if (!name || !email || !phone) {
      return res.status(400).json({
        success: false,
        message: "Name, email and phone are required.",
      });
    }

    const lead = await Lead.create({
      name,
      email,
      phone,
      company,
      source: source || "Website",
      status: "New",
      createdBy: null,
      assignedTo: null,
      followUpNote: message || "",
    });

    return res.status(201).json({
      success: true,
      message: "Lead submitted successfully.",
      lead,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createPublicLead,
};