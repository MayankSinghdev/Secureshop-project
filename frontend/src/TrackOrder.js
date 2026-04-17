import React, { useState } from "react";

function TrackOrder() {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(false);

  // 🎨 STATUS COLOR
  const getColor = (status) => {
    if (status === "Delivered") return "green";
    if (status === "Out for Delivery") return "orange";
    if (status === "Shipped") return "blue";
    return "gray";
  };

  // 📊 PROGRESS WIDTH
  const getProgress = (status) => {
    if (status === "Ordered") return "25%";
    if (status === "Shipped") return "50%";
    if (status === "Out for Delivery") return "75%";
    if (status === "Delivered") return "100%";
    return "0%";
  };

  // 🔥 TRACK FROM BACKEND (IMPROVED)
  const track = async () => {
    if (!orderId.trim()) {
      return alert("Please enter Order ID ⚠️");
    }

    try {
      setLoading(true);
      setOrder(null);

      const res = await fetch(
        `http://localhost:5001/api/orders/track/${orderId}`
      );

      const data = await res.json();

      if (!data.success) {
        alert(data.message || "Order Not Found ❌");
      } else {
        setOrder(data.order);
      }

    } catch (err) {
      console.log("TRACK ERROR:", err);
      alert("Server error ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      padding: "40px",
      background: "#f3f3f3",
      minHeight: "100vh"
    }}>
      <div style={{
        maxWidth: "500px",
        margin: "auto",
        background: "white",
        padding: "30px",
        borderRadius: "10px"
      }}>
        <h2>📦 Track Your Order</h2>

        <input
          placeholder="Enter Order ID"
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          style={{
            padding: "10px",
            width: "100%",
            marginTop: "10px",
            borderRadius: "5px",
            border: "1px solid #ccc"
          }}
        />

        <button
          onClick={track}
          disabled={loading}
          style={{
            marginTop: "10px",
            width: "100%",
            padding: "10px",
            background: loading ? "gray" : "#ff9900",
            border: "none",
            cursor: "pointer",
            borderRadius: "5px",
            color: "white"
          }}
        >
          {loading ? "Tracking..." : "Track Order"}
        </button>

        {/* 🔥 RESULT */}
        {order && (
          <div style={{ marginTop: "20px" }}>

            {/* ORDER ID */}
            <p><strong>Order ID:</strong> {order.orderId}</p>

            {/* ITEMS */}
            {order.items.map((item, i) => (
              <div key={i} style={{
                display: "flex",
                gap: "10px",
                marginBottom: "10px"
              }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "70px",
                    height: "70px",
                    objectFit: "cover",
                    borderRadius: "5px"
                  }}
                />

                <div>
                  <p>{item.name}</p>
                  <p>₹ {item.price} × {item.qty}</p>
                </div>
              </div>
            ))}

            {/* TOTAL */}
            <h3>Total: ₹ {order.total}</h3>

            {/* STATUS */}
            <p style={{
              color: getColor(order.status),
              fontWeight: "bold"
            }}>
              Status: {order.status}
            </p>

            {/* PROGRESS BAR */}
            <div style={{
              height: "10px",
              background: "#ddd",
              borderRadius: "5px",
              overflow: "hidden",
              marginTop: "10px"
            }}>
              <div style={{
                width: getProgress(order.status),
                background: "green",
                height: "100%",
                transition: "0.5s"
              }} />
            </div>

            {/* LABELS */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: "12px",
              marginTop: "5px"
            }}>
              <span>Ordered</span>
              <span>Shipped</span>
              <span>Out</span>
              <span>Delivered</span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}

export default TrackOrder;