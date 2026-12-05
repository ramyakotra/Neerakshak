
const express = require("express");
const multer = require("multer");

const router = express.Router();

const {
  createComplaint,
  getComplaints,
  getUserComplaints,
  updateComplaintStatus,
  archiveComplaint,
} = require("../controllers/complaintController");

const adminAuth = require("../middleware/adminAuth");

const upload = multer({
  storage: multer.memoryStorage(),

  limits: {
    fileSize: 5 * 1024 * 1024,
  },

  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed."));
    }
  },
});

// Citizen routes
router.post("/", upload.single("image"), createComplaint);

router.get("/user/:userId", getUserComplaints);

// Admin-only routes
router.get("/", adminAuth, getComplaints);

router.put("/:id/status", adminAuth, updateComplaintStatus);

router.put("/:id/archive", adminAuth, archiveComplaint);

module.exports = router;
