const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Product"
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  text: String,
  rating: Number,
  isFake: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model("Review", reviewSchema);