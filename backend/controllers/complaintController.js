const Complaint = require("../models/Complaint");

// =========================================================
// CREATE COMPLAINT
// =========================================================

const createComplaint = async (req, res) => {
  try {
    console.log("🔥 POST request received!");
    console.log("Body:", req.body);
    console.log("File:", req.file);

    const {
      userId,
      issueType,
      location,
      description,
    } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Complaint image is required.",
      });
    }

    const imagePath = `/uploads/${req.file.filename}`;

    const complaint = await Complaint.create({
      userId,
      issueType,
      location,
      description,
      image: imagePath,
    });

    console.log("✅ Complaint saved!");
    console.log("👤 Complaint owner:", userId);
    console.log("🖼️ Image:", imagePath);

    res.status(201).json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    console.error("❌ CREATE ERROR:", error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// GET ALL ACTIVE COMPLAINTS - ADMIN
// =========================================================

const getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      archived: false,
    }).sort({
      createdAt: -1,
    });

    res.json({
      success: true,
      data: complaints,
    });
  } catch (error) {
    console.error("❌ GET ERROR:", error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// GET COMPLAINTS OF ONE CITIZEN
// =========================================================

const getUserComplaints = async (req, res) => {
  try {
    const { userId } = req.params;

    console.log(
      "👤 Fetching complaints for user:",
      userId
    );

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required.",
      });
    }

    const complaints = await Complaint.find({
      userId: userId,
    }).sort({
      createdAt: -1,
    });

    console.log(
      `✅ Found ${complaints.length} complaints for user ${userId}`
    );

    res.json({
      success: true,
      data: complaints,
    });
  } catch (error) {
    console.error(
      "❌ USER COMPLAINTS ERROR:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// UPDATE COMPLAINT STATUS
// =========================================================

const updateComplaintStatus = async (req, res) => {
  try {
    console.log("🔥 UPDATE REQUEST RECEIVED");
    console.log("ID:", req.params.id);
    console.log("STATUS:", req.body.status);

    const complaint =
      await Complaint.findByIdAndUpdate(
        req.params.id,
        {
          status: req.body.status,
        },
        {
          new: true,
        }
      );

    if (!complaint) {
      console.log("❌ Complaint not found");

      return res.status(404).json({
        success: false,
        message: "Complaint not found",
      });
    }

    console.log(
      "✅ Status updated:",
      complaint.status
    );

    res.json({
      success: true,
      data: complaint,
    });
  } catch (error) {
    console.error(
      "❌ UPDATE ERROR:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// =========================================================
// ARCHIVE RESOLVED COMPLAINT - ADMIN
// =========================================================

const archiveComplaint = async (req, res) => {
  try {
    console.log("🗑️ ARCHIVE REQUEST RECEIVED");
    console.log("ID:", req.params.id);

    const complaint = await Complaint.findById(
      req.params.id
    );

    if (!complaint) {
      console.log("❌ Complaint not found");

      return res.status(404).json({
        success: false,
        message: "Complaint not found.",
      });
    }

    if (complaint.status !== "Resolved") {
      return res.status(400).json({
        success: false,
        message:
          "Only resolved complaints can be removed.",
      });
    }

    complaint.archived = true;

    await complaint.save();

    console.log("✅ Complaint archived:", complaint._id);

    res.json({
      success: true,
      message: "Complaint removed from admin dashboard.",
      data: complaint,
    });
  } catch (error) {
    console.error(
      "❌ ARCHIVE ERROR:",
      error.message
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createComplaint,
  getComplaints,
  getUserComplaints,
  updateComplaintStatus,
  archiveComplaint,
};