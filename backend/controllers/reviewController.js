const Review = require("../models/Review");

// ================= FAKE REVIEW DETECTION =================
const isFakeReview = (text) => {
  if (!text) return true;

  const lower = text.toLowerCase();

  // Rule 1: Too short
  if (text.length < 5) return true;

  // Rule 2: Less than 3 words
  if (text.split(" ").length < 3) return true;

  // Rule 3: Repeated words
  const words = lower.split(" ");
  const uniqueWords = new Set(words);
  if (uniqueWords.size < words.length / 2) return true;

  // Rule 4: Spam keywords
  const spamWords = ["buy now", "free", "click here", "offer", "visit link"];
  for (let word of spamWords) {
    if (lower.includes(word)) return true;
  }

  // Rule 5: Repeated characters (gooooood)
  if (/(.)\1{3,}/.test(text)) return true;

  return false;
};

// ================= ADD REVIEW =================
exports.addReview = async (req, res) => {
  try {
    console.log("ADD REVIEW HIT ✅");
    console.log("BODY:", req.body);

    const { productId, text, rating } = req.body;

    // ✅ validation
    if (!productId || !text) {
      return res.status(400).json({ message: "ProductId and text required" });
    }

    const fake = isFakeReview(text);

    const review = new Review({
      productId,
      text,
      rating,
      isFake: fake
    });

    await review.save();

    console.log("REVIEW SAVED:", review);

    res.json({
      status: fake ? "Fake ❌" : "Genuine ✅",
      message: fake
        ? "This review looks fake or spam"
        : "Review added successfully",
      review
    });

  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ================= GET REVIEWS =================
exports.getReviews = async (req, res) => {
  try {
    console.log("GET REVIEWS HIT ✅");

    const { productId } = req.params;

    const reviews = await Review.find({
      productId,
      isFake: false
    });

    console.log("REVIEWS:", reviews);

    res.json(reviews);

  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};