const Complaint = require("../models/Complaint");


// =========================================================
// CREATE COMPLAINT
// =========================================================

const createComplaint = async (req, res) => {
  try {
    console.log("🔥 POST request received!");
    console.log(req.body);

    const {
      userId,
      issueType,
      location,
      description,
      image,
    } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: "User ID is required.",
      });
    }

    const complaint = await Complaint.create({
      userId,
      issueType,
      location,
      description,
      image,
    });

    console.log("✅ Complaint saved!");
    console.log("👤 Complaint owner:", userId);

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
// GET ALL COMPLAINTS - ADMIN
// =========================================================

const getComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .sort({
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


module.exports = {
  createComplaint,
  getComplaints,
  getUserComplaints,
  updateComplaintStatus,
};