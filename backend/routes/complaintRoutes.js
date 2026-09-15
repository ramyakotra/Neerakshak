const express = require("express");

const router = express.Router();

const {
  createComplaint,
  getComplaints,
  getUserComplaints,
  updateComplaintStatus,
} = require("../controllers/complaintController");


// =========================================================
// POST - CREATE COMPLAINT
// =========================================================

router.post("/", createComplaint);


// =========================================================
// GET - GET ALL COMPLAINTS
// Used by ADMIN
// =========================================================

router.get("/", getComplaints);


// =========================================================
// GET - GET COMPLAINTS OF ONE CITIZEN
// =========================================================

router.get("/user/:userId", getUserComplaints);


// =========================================================
// PUT - UPDATE COMPLAINT STATUS
// =========================================================

router.put("/:id/status", updateComplaintStatus);


module.exports = router;