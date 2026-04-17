import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Cart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  // ✅ REMOVE ITEM
  const removeItem = (index) => {
    let updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // ✅ CHANGE QUANTITY 🔥
  const changeQty = (index, type) => {
    let updated = [...cart];

    if (type === "inc") {
      updated[index].qty += 1;
    } else {
      if (updated[index].qty > 1) {
        updated[index].qty -= 1;
      }
    }

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  // ✅ TOTAL (FIXED 🔥)
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  // ✅ PROCEED FLOW (FIXED 🔥)
  const handleCheckout = () => {
    const user = localStorage.getItem("user");

    if (!user) {
      alert("Please login first 🔐");
      navigate("/login");
      return;
    }

    // Save cart for next steps
    localStorage.setItem("cartCheckout", JSON.stringify(cart));

    navigate("/address");
  };

  return (
    <div style={{ padding: "20px", background: "#f3f3f3", minHeight: "100vh" }}>

      <h2 style={{ marginBottom: "20px" }}>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <h3>Your cart is empty 😢</h3>
      ) : (
        <div style={{ display: "flex", gap: "20px" }}>

          {/* 🔥 ITEMS */}
          <div style={{ flex: 3 }}>
            {cart.map((item, i) => (
              <div key={i} style={{
                display: "flex",
                gap: "20px",
                background: "white",
                padding: "15px",
                marginBottom: "15px",
                borderRadius: "10px"
              }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: "120px", height: "120px", objectFit: "cover" }}
                />

                <div style={{ flex: 1 }}>
                  <h3>{item.name}</h3>
                  <p>₹ {item.price}</p>

                  {/* 🔥 QTY CONTROLS */}
                  <div style={{ marginTop: "10px" }}>
                    <button onClick={() => changeQty(i, "dec")}>-</button>
                    <span style={{ margin: "0 10px" }}>{item.qty}</span>
                    <button onClick={() => changeQty(i, "inc")}>+</button>
                  </div>

                  <p style={{ marginTop: "10px" }}>
                    Subtotal: ₹ {item.price * item.qty}
                  </p>

                  <button
                    onClick={() => removeItem(i)}
                    style={{
                      background: "red",
                      color: "white",
                      border: "none",
                      padding: "6px 10px",
                      cursor: "pointer",
                      marginTop: "10px"
                    }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* 🔥 SUMMARY */}
          <div style={{
            flex: 1,
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            height: "fit-content"
          }}>
            <h3>Order Summary</h3>

            <p>Total Items: {cart.length}</p>
            <h2>₹ {total}</h2>

            <button
              onClick={handleCheckout}
              style={{
                width: "100%",
                padding: "12px",
                background: "green",
                color: "white",
                border: "none",
                cursor: "pointer",
                marginTop: "10px",
                borderRadius: "5px"
              }}
            >
              Proceed to Checkout
            </button>
          </div>

        </div>
      )}
    </div>
  );
}

export default Cart;