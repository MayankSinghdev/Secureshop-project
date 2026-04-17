const express = require("express");
const router = express.Router();

const { sendOTP, verifyOTP } = require("../controllers/authController");

router.post("/send-otp", sendOTP);
router.post("/verify-otp", verifyOTP);

module.exports = router;
const { getAllUsers } = require("../controllers/authController");

// 🔥 ADMIN USERS ROUTE
router.get("/users", getAllUsers);