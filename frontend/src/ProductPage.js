import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { products as data } from "./assets/assets";

function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [text, setText] = useState("");
  const [rating, setRating] = useState(5);

  // ✅ LOAD PRODUCT
  useEffect(() => {
    const found = data.find(p => p._id === id);
    setProduct(found);
  }, [id]);

  // ✅ LOAD REVIEWS
  useEffect(() => {
    fetch(`http://localhost:5001/api/reviews/${id}`)
      .then(res => res.json())
      .then(resData => {
        if (Array.isArray(resData)) {
          setReviews(resData);
        } else {
          setReviews([]);
        }
      })
      .catch(() => setReviews([]));
  }, [id]);

  // ✅ ADD REVIEW
  const addReview = async () => {
    if (!text) return alert("Write something first");

    try {
      const res = await fetch("http://localhost:5001/api/reviews", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          productId: id,
          text,
          rating
        })
      });

      const result = await res.json();
      alert(result.message || "Review added");

      setText("");

      const updated = await fetch(`http://localhost:5001/api/reviews/${id}`);
      const newData = await updated.json();

      if (Array.isArray(newData)) {
        setReviews(newData);
      }

    } catch {
      alert("Error adding review");
    }
  };

  // ============================
  // 🟢 BUY NOW (FINAL AMAZON FLOW)
  // ============================
  const handleBuyNow = () => {
    const user = localStorage.getItem("user");

    const productData = {
      productId: product._id,
      name: product.name,
      price: product.price,
      image: Array.isArray(product.image)
        ? product.image[0]
        : product.image,
      qty: 1
    };

    // 🔥 SAVE PRODUCT
    localStorage.setItem("buyNowProduct", JSON.stringify(productData));

    // 🔥 CLEAR CART CHECKOUT
    localStorage.removeItem("cartCheckout");

    // 🔐 IF NOT LOGGED IN → GO LOGIN
    if (!user) {
      alert("Please login to continue 🔐");

      // ✅ CORRECT FLAG
      localStorage.setItem("redirectAfterLogin", "checkout");

      navigate("/login");
      return;
    }

    // ✅ IF LOGGED IN → ADDRESS
    navigate("/address");
  };

  // ============================
  // 🛒 ADD TO CART
  // ============================
  const handleAddToCart = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    const existing = cart.find(item => item.productId === product._id);

    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({
        productId: product._id,
        name: product.name,
        price: product.price,
        image: Array.isArray(product.image)
          ? product.image[0]
          : product.image,
        qty: 1
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    window.dispatchEvent(new Event("cartUpdated"));

    alert("Added to cart 🛒");
  };

  if (!product) return <h2 style={{ padding: "20px" }}>Loading...</h2>;

  return (
    <div style={{ padding: "20px", background: "#f3f3f3", minHeight: "100vh" }}>

      {/* 🔥 PRODUCT */}
      <div style={{
        display: "flex",
        gap: "30px",
        background: "white",
        padding: "20px",
        borderRadius: "10px"
      }}>

        <img
          src={Array.isArray(product.image) ? product.image[0] : product.image}
          alt={product.name}
          style={{ width: "300px", borderRadius: "10px" }}
        />

        <div>
          <h2>{product.name}</h2>
          <p>{product.description}</p>

          <h3 style={{ color: "#B12704" }}>₹ {product.price}</h3>

          {/* 🟢 BUY NOW */}
          <button
            onClick={handleBuyNow}
            style={{
              background: "green",
              color: "white",
              padding: "12px",
              border: "none",
              marginTop: "10px",
              cursor: "pointer",
              borderRadius: "5px",
              width: "200px"
            }}
          >
            Buy Now
          </button>

          {/* 🛒 ADD TO CART */}
          <button
            onClick={handleAddToCart}
            style={{
              background: "#f0c14b",
              border: "none",
              padding: "12px",
              marginTop: "10px",
              marginLeft: "10px",
              cursor: "pointer",
              borderRadius: "5px",
              width: "200px"
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* 🔥 ADD REVIEW */}
      <div style={{ marginTop: "30px" }}>
        <h3>Add Review</h3>

        <textarea
          placeholder="Write your review..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          style={{ width: "100%", padding: "10px" }}
        />

        <br /><br />

        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value="5">5 ⭐</option>
          <option value="4">4 ⭐</option>
          <option value="3">3 ⭐</option>
          <option value="2">2 ⭐</option>
          <option value="1">1 ⭐</option>
        </select>

        <br /><br />

        <button
          onClick={addReview}
          style={{
            background: "#ff9900",
            border: "none",
            padding: "10px",
            cursor: "pointer"
          }}
        >
          Submit Review
        </button>
      </div>

      {/* 🔥 REVIEWS */}
      <div style={{ marginTop: "30px" }}>
        <h3>Reviews</h3>

        {reviews.length === 0 ? (
          <p>No reviews yet</p>
        ) : (
          reviews.map((r, index) => (
            <div key={index} style={{
              border: "1px solid #ddd",
              padding: "10px",
              marginTop: "10px",
              borderRadius: "5px",
              background: r.isFake ? "#ffe6e6" : "white"
            }}>
              <p>{r.text}</p>
              <p>Rating: {r.rating}</p>

              {r.isFake && (
                <p style={{ color: "red", fontWeight: "bold" }}>
                  Fake Review ❌
                </p>
              )}
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default ProductPage;