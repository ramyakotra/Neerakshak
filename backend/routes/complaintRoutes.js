const express = require("express");
const router = express.Router();

const {
  createComplaint,
  getComplaints,
  getUserComplaints,
  updateComplaintStatus,
} = require("../controllers/complaintController");

const adminAuth = require("../middleware/adminAuth");

// Citizen routes
router.post("/", createComplaint);
router.get("/user/:userId", getUserComplaints);

// Admin-only routes
router.get("/", adminAuth, getComplaints);
router.put("/:id/status", adminAuth, updateComplaintStatus);

module.exports = router;