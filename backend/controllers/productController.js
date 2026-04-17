const Product = require("../models/Product");

// ================= GET ALL PRODUCTS =================
exports.getProducts = async (req, res) => {
  try {
    console.log("GET PRODUCTS HIT ✅");

    const products = await Product.find();

    console.log("PRODUCTS:", products);

    res.json(products);

  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ================= ADD PRODUCT =================
exports.addProduct = async (req, res) => {
  try {
    console.log("ADD PRODUCT HIT ✅");
    console.log("BODY:", req.body);

    const { name, price, image, description } = req.body;

    // ✅ VALIDATION (IMPORTANT)
    if (!name || !price) {
      return res.status(400).json({ message: "Name and price required" });
    }

    const product = new Product({
      name,
      price,
      image,
      description
    });

    await product.save();

    console.log("PRODUCT SAVED:", product);

    res.json(product);

  } catch (error) {
    console.log("ERROR:", error);
    res.status(500).json({ message: "Server error" });
  }
};