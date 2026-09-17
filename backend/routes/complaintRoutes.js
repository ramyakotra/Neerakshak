const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();

const {
  createComplaint,
  getComplaints,
  getUserComplaints,
  updateComplaintStatus,
  archiveComplaint,
} = require("../controllers/complaintController");

const adminAuth = require("../middleware/adminAuth");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "../uploads"));
  },

  filename: (req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase();

    const filename = `complaint-${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${extension}`;

    cb(null, filename);
  },
});

const upload = multer({
  storage: storage,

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