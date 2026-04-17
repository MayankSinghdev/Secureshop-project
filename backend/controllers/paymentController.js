require("dotenv").config();

const Razorpay = require("razorpay");
const crypto = require("crypto");
const Order = require("../models/Order");

// ✅ INIT RAZORPAY
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

// ==============================
// ✅ CREATE ORDER (RAZORPAY)
// ==============================
exports.createOrder = async (req, res) => {
  try {
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid amount ❌"
      });
    }

    const order = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: "order_" + Date.now()
    });

    res.json({
      success: true,
      order
    });

  } catch (err) {
    console.log("CREATE ORDER ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Error creating Razorpay order ❌"
    });
  }
};

// ==============================
// ✅ VERIFY PAYMENT
// ==============================
exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      items,
      total,
      user,
      address
    } = req.body;

    const body = `${razorpay_order_id}|${razorpay_payment_id}`;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Invalid signature ❌"
      });
    }

    // ✅ SAVE ORDER (ONLINE)
    const newOrder = new Order({
      orderId: "ORD" + Date.now(),

      // ✅ FIXED USER
      user: (() => {
        try {
          const u = JSON.parse(user);
          return u?.phone || u?.email || "guest";
        } catch {
          return user || "guest";
        }
      })(),

      items,
      total,
      paymentId: razorpay_payment_id,
      razorpayOrderId: razorpay_order_id,

      address: {
        fullName: address?.fullName || "",
        phone: address?.phone || "",
        addressLine: address?.addressLine || "",
        city: address?.city || "",
        state: address?.state || "",
        pincode: address?.pincode || ""
      },

      status: "Ordered",
      paymentStatus: "Paid",
      paymentMethod: "Online"
    });

    await newOrder.save();

    res.json({
      success: true,
      message: "Payment verified & order saved ✅"
    });

  } catch (err) {
    console.log("VERIFY ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Verification failed ❌"
    });
  }
};

// ==============================
// 🚚 COD ORDER (FINAL WORKING)
// ==============================
exports.createCODOrder = async (req, res) => {
  try {
    const { items, total, user, address } = req.body;

    console.log("🔥 COD REQUEST BODY:", req.body);

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "No items found ❌"
      });
    }

    if (!address || !address.fullName) {
      return res.status(400).json({
        success: false,
        message: "Address required ❌"
      });
    }

    const newOrder = new Order({
      orderId: "ORD" + Date.now(),

      // ✅ FIXED USER
      user: (() => {
        try {
          const u = JSON.parse(user);
          return u?.phone || u?.email || "guest";
        } catch {
          return user || "guest";
        }
      })(),

      items,
      total: total || 0,
      paymentId: "COD_" + Date.now(),

      address: {
        fullName: address.fullName,
        phone: address.phone,
        addressLine: address.addressLine,
        city: address.city,
        state: address.state,
        pincode: address.pincode
      },

      status: "Ordered",
      paymentStatus: "Pending",
      paymentMethod: "COD"
    });

    await newOrder.save();

    res.json({
      success: true,
      message: "COD Order placed ✅",
      order: newOrder
    });

  } catch (err) {
    console.log("🔥 COD ERROR FULL:", err);
    res.status(500).json({
      success: false,
      message: "COD order failed ❌"
    });
  }
};