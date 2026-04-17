const User = require("../models/User");
const jwt = require("jsonwebtoken");
// Generate OTP
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

// ================= SEND OTP =================
exports.sendOTP = async (req, res) => {
  try {
    console.log("SEND OTP HIT ✅");
    console.log("BODY:", req.body);

    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({ message: "Phone is required" });
    }

    const otp = generateOTP();

    console.log("Generated OTP:", otp);

    let user = await User.findOne({ phone });

    if (!user) {
      user = new User({ phone, otp });
    } else {
      user.otp = otp;
    }

    await user.save();

    res.json({
      message: "OTP sent successfully",
      otp: otp // ⚠️ testing only
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// ================= VERIFY OTP =================
exports.verifyOTP = async (req, res) => {
  try {
    console.log("VERIFY BODY:", req.body);

    const { phone, otp } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({ message: "Phone and OTP required" });
    }

    const user = await User.findOne({ phone });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (user.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    user.isVerified = true;
    await user.save();

    // 🔐 JWT TOKEN
    const token = jwt.sign(
      { id: user._id, phone: user.phone },
      "secretkey",
      { expiresIn: "7d" }
    );

    res.json({
      message: "Login successful ✅",
      token: token
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};
// 🔥 ADMIN: GET ALL USERS
exports.getAllUsers = async (req, res) => {
  try {
    const User = require("../models/User");

    const users = await User.find().select("-password");

    res.json({
      success: true,
      users
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false
    });
  }
};