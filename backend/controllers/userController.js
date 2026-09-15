const User = require("../models/User");
const bcrypt = require("bcryptjs");

// REGISTER USER
const registerUser = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      age,
      sex,
      email,
      password,
    } = req.body;

    // Check if email already exists
    const existingUser = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Email already registered",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      age,
      sex,
      email: email.trim().toLowerCase(),
      password: hashedPassword,
    });

    res.status(201).json({
      success: true,
      message: "Registration successful",
      data: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        age: user.age,
        sex: user.sex,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("❌ Registration error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// LOGIN USER
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    // Check password
    const passwordMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    res.json({
      success: true,
      message: "Login successful",
      data: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        age: user.age,
        sex: user.sex,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("❌ Login error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE USER PROFILE
const updateUserProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      firstName,
      lastName,
      age,
      sex,
    } = req.body;

    // Check required fields
    if (!firstName || !lastName || !age || !sex) {
      return res.status(400).json({
        success: false,
        message: "All profile fields are required",
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      id,
      {
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        age,
        sex,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      message: "Profile updated successfully",
      data: {
        id: updatedUser._id,
        firstName: updatedUser.firstName,
        lastName: updatedUser.lastName,
        age: updatedUser.age,
        sex: updatedUser.sex,
        email: updatedUser.email,
      },
    });
  } catch (error) {
    console.error("❌ Update profile error:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to update profile",
      error: error.message,
    });
  }
};


module.exports = {
  registerUser,
  loginUser,
  updateUserProfile,
};