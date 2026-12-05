
const Admin = require("../models/Admin");
const jwt = require("jsonwebtoken");
const speakeasy = require("speakeasy");

const loginAdmin = async (req, res) => {
  try {
    const { username, password, otp } = req.body;

    // Validate username and password
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required",
      });
    }

    // Verify common admin username and password
    if (
      username.trim() !== process.env.ADMIN_USERNAME ||
      password !== process.env.ADMIN_PASSWORD
    ) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    // Find existing admin record for MFA verification
    const admin = await Admin.findOne({
      username: process.env.ADMIN_USERNAME,
    });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    // MFA verification
    if (admin.mfaEnabled) {
      if (!otp) {
        return res.status(401).json({
          success: false,
          mfaRequired: true,
          message: "MFA verification required",
        });
      }

      const isOtpValid = speakeasy.totp.verify({
        secret: admin.mfaSecret,
        encoding: "base32",
        token: otp.trim(),
        window: 1,
      });

      if (!isOtpValid) {
        return res.status(401).json({
          success: false,
          mfaRequired: true,
          message: "Invalid MFA code",
        });
      }
    }

    // Create JWT ONLY after password + MFA verification
    const token = jwt.sign(
      {
        id: admin._id,
        username: admin.username,
        role: admin.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "2h",
      }
    );

    res.json({
      success: true,
      message: "Admin login successful",
      token,
      admin: {
        id: admin._id,
        username: admin.username,
        name: admin.name,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error("Admin login error:", error);

    res.status(500).json({
      success: false,
      message: "Server error during admin login",
    });
  }
};

module.exports = {
  loginAdmin,
};
