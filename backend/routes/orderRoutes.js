const express = require("express");
const router = express.Router();
const Order = require("../models/Order");


// ============================================
// 🔥 ADMIN - GET ALL ORDERS
// ============================================
router.get("/admin/all", async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders
    });

  } catch (err) {
    console.log("ADMIN ORDER ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Error fetching all orders ❌"
    });
  }
});


// ============================================
// 🔥 ADMIN - UPDATE ORDER STATUS
// ============================================
router.put("/admin/status/:id", async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatus = [
      "Ordered",
      "Shipped",
      "Out for Delivery",
      "Delivered",
      "Cancelled"
    ];

    if (!allowedStatus.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid status ❌"
      });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({
        success: false,
        message: "Order not found ❌"
      });
    }

    res.json({
      success: true,
      order: updatedOrder
    });

  } catch (err) {
    console.log("STATUS UPDATE ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Status update failed ❌"
    });
  }
});


// ============================================
// ❌ USER CANCEL ORDER (🔥 FIXED)
// ============================================
router.put("/cancel/:orderId", async (req, res) => {
  try {
    const { orderId } = req.params;

    // ✅ SAFE BODY (even if undefined)
    const reason = (req.body && req.body.reason) ? req.body.reason : "No reason";

    const order = await Order.findOne({ orderId });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found ❌"
      });
    }

    if (order.status === "Delivered") {
      return res.status(400).json({
        success: false,
        message: "Delivered order cannot be cancelled ❌"
      });
    }

    // ✅ UPDATE DIRECTLY (NO FAIL)
    await Order.findOneAndUpdate(
      { orderId },
      {
        status: "Cancelled",
        cancelReason: reason
      },
      { new: true }
    );

    res.json({
      success: true,
      message: "Order cancelled successfully ✅"
    });

  } catch (err) {
    console.log("❌ CANCEL ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Server error ❌"
    });
  }
});


// ============================================
// 🔥 TRACK ORDER (PUT BEFORE :user ROUTE)
// ============================================
router.get("/track/:orderId", async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findOne({ orderId });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found ❌"
      });
    }

    res.json({
      success: true,
      order
    });

  } catch (err) {
    console.log("TRACK ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Error tracking order ❌"
    });
  }
});


// ============================================
// ✅ USER - GET ORDERS BY USER (KEEP LAST)
// ============================================
router.get("/:user", async (req, res) => {
  try {
    const { user } = req.params;

    if (!user || user === "null" || user === "undefined") {
      return res.status(400).json({
        success: false,
        message: "User is required ❌"
      });
    }

    const orders = await Order.find({ user })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders
    });

  } catch (err) {
    console.log("USER ORDER ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Error fetching orders ❌"
    });
  }
});

module.exports = router;