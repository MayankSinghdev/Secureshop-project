import React from "react";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const cart = JSON.parse(localStorage.getItem("cart")) || [];

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🧾 Checkout</h2>

      {cart.map((item, i) => (
        <div key={i} style={{ borderBottom: "1px solid #ddd", padding: "10px" }}>
          <p>{item.name}</p>
          <p>₹ {item.price}</p>
        </div>
      ))}

      <h3>Total: ₹ {total}</h3>

      <button
        onClick={() => navigate("/address")}
        style={{
          padding: "10px",
          background: "orange",
          border: "none",
          cursor: "pointer"
        }}
      >
        Proceed to Address
      </button>
    </div>
  );
}

export default Checkout;