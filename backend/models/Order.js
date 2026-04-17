const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    // 🆔 ORDER ID
    orderId: {
      type: String,
      required: true,
      unique: true,
      index: true
    },

    // 👤 USER
    user: {
      type: String,
      required: true,
      index: true
    },

    // 📦 ITEMS
    items: [
      {
        name: {
          type: String,
          required: true
        },
        price: {
          type: Number,
          required: true
        },
        image: String,
        qty: {
          type: Number,
          required: true,
          default: 1
        }
      }
    ],

    // 💰 TOTAL
    total: {
      type: Number,
      required: true
    },

    // 💳 PAYMENT
    paymentId: String,

    razorpayOrderId: String,

    paymentStatus: {
      type: String,
      enum: ["Pending", "Paid", "Failed"],
      default: "Paid"
    },

    paymentMethod: {
      type: String,
      enum: ["Online", "COD"],
      default: "Online"
    },

    // 📍 ADDRESS
    address: {
      fullName: { type: String },
      phone: { type: String },
      pincode: { type: String },
      city: { type: String },
      state: { type: String },
      addressLine: { type: String }
    },

    // 🚚 STATUS
    status: {
      type: String,
      enum: ["Ordered", "Shipped", "Out for Delivery", "Delivered", "Cancelled"],
      default: "Ordered"
    },

    // ✅ 🔥 ADD THIS (ONLY CHANGE)
    cancelReason: {
      type: String,
      default: ""
    },

    // 📊 TRACKING HISTORY
    statusHistory: [
      {
        status: String,
        date: {
          type: Date,
          default: Date.now
        }
      }
    ]
  },
  {
    timestamps: true
  }
);


// =====================================
// 🔥 SAFE INIT STATUS HISTORY
// =====================================
orderSchema.pre("save", function (next) {
  if (this.isNew) {
    if (!this.statusHistory) {
      this.statusHistory = [];
    }

    this.statusHistory.push({
      status: this.status
    });
  }
  next();
});


// =====================================
// 🔥 SAFE STATUS UPDATE HOOK
// =====================================
orderSchema.pre("findOneAndUpdate", function (next) {
  const update = this.getUpdate();

  if (update.status) {
    this.setUpdate({
      ...update,
      $push: {
        ...(update.$push || {}),
        statusHistory: {
          status: update.status,
          date: new Date()
        }
      }
    });
  }

  next();
});


module.exports = mongoose.model("Order", orderSchema);