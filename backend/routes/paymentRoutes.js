const express = require("express");
const router = express.Router();

const {
  createOrder,
  verifyPayment,
  createCODOrder // 🔥 ADD THIS
} = require("../controllers/paymentController");

// ✅ Razorpay Order
router.post("/create-order", createOrder);

// ✅ Verify Payment
router.post("/verify-payment", verifyPayment);

// ✅ COD ORDER (🔥 FIX)
router.post("/cod", createCODOrder);

module.exports = router;