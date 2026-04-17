const express = require("express");
const router = express.Router();
const Order = require("../models/Order");


// ============================================
// 🔥 ADMIN - GET ALL ORDERS (ADDED FIX)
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
    console.log("ADMIN FETCH ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Error fetching all orders ❌"
    });
  }
});


// ============================================
// 🔥 ADMIN - UPDATE ORDER STATUS (ADDED FIX)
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
    console.log("ADMIN STATUS ERROR:", err);
    res.status(500).json({
      success: false,
      message: "Status update failed ❌"
    });
  }
});


// ============================================
// ✅ GET ORDERS BY USER (YOUR ORIGINAL)
// ============================================
router.get("/:user", async (req, res) => {
  try {
    const { user } = req.params;

    if (!user || user === "null" || user === "undefined") {
      return res.status(400).json({
        success: false,
        message: "User required ❌"
      });
    }

    const orders = await Order.find({ user }).sort({ createdAt: -1 });

    res.json({
      success: true,
      orders
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Error fetching orders ❌"
    });
  }
});

module.exports = router;