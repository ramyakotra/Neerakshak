const express = require("express");

const router = express.Router();

const {
  registerUser,
  loginUser,
  updateUserProfile,
} = require("../controllers/userController");

// Register
router.post("/register", registerUser);

// Login
router.post("/login", loginUser);

// Update profile
router.put("/:id", updateUserProfile);

module.exports = router;