import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // 🔥 FETCH ORDERS (FIXED USER)
  const fetchOrders = useCallback(async () => {
    try {
      const storedUser = JSON.parse(localStorage.getItem("user"));

      if (!storedUser) {
        alert("Please login first ❌");
        navigate("/login");
        return;
      }

      // ✅ KEEP SAME (correct)
      const userId = storedUser.phone || storedUser.email;

      const res = await fetch(`http://localhost:5001/api/orders/${userId}`);
      const data = await res.json();

      if (data.success) {
        setOrders(data.orders || []);
      } else {
        setOrders([]);
      }

    } catch (err) {
      console.log(err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  // 🔁 LOAD ON START
  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  // 🔄 AUTO REFRESH
  useEffect(() => {
    const interval = setInterval(fetchOrders, 7000);
    return () => clearInterval(interval);
  }, [fetchOrders]);

  // 🎨 STATUS COLOR
  const getColor = (status) => {
    if (status === "Delivered") return "green";
    if (status === "Out for Delivery") return "orange";
    if (status === "Shipped") return "blue";
    if (status === "Cancelled") return "red";
    return "gray";
  };

  // 📊 PROGRESS
  const getProgress = (status) => {
    if (status === "Ordered") return "25%";
    if (status === "Shipped") return "50%";
    if (status === "Out for Delivery") return "75%";
    if (status === "Delivered") return "100%";
    return "0%";
  };

  // 📋 COPY ORDER ID
  const copyId = (id) => {
    navigator.clipboard.writeText(id);
    alert("Order ID copied ✅");
  };

  // ❌ CANCEL ORDER (FIX ADDED ONLY)
  const cancelOrder = async (orderId) => {
    const reason = prompt(
      "Select reason:\n1. Ordered by mistake\n2. Found cheaper\n3. Delivery too slow\n4. Other"
    );

    if (!reason) return;

    try {
      const res = await fetch(`http://localhost:5001/api/orders/cancel/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason })
      });

      const data = await res.json();

      if (data.success) {
        alert("Order Cancelled ✅");
        fetchOrders(); // 🔥 refresh list
      } else {
        alert("Cancel failed ❌");
      }

    } catch (err) {
      console.log(err);
      alert("Server error ❌");
    }
  };

  // ⏳ LOADING UI
  if (loading) {
    return <h2 style={{ padding: "20px" }}>Loading orders...</h2>;
  }

  return (
    <div style={{ padding: "20px", background: "#f3f3f3", minHeight: "100vh" }}>
      <h2>📦 My Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order) => (
          <div key={order._id} style={{
            border: "1px solid #ddd",
            padding: "15px",
            marginTop: "15px",
            borderRadius: "10px",
            background: "white"
          }}>

            {/* ORDER ID */}
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <p><strong>Order ID:</strong> {order.orderId}</p>

              <button onClick={() => copyId(order.orderId)}>
                📋 Copy
              </button>
            </div>

            {/* ITEMS */}
            {order.items?.map((item, i) => (
              <div key={i} style={{
                display: "flex",
                gap: "15px",
                marginBottom: "10px"
              }}>
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: "80px", height: "80px", borderRadius: "8px" }}
                />

                <div>
                  <h4>{item.name}</h4>
                  <p>₹ {item.price} × {item.qty}</p>
                </div>
              </div>
            ))}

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
              overflow: "hidden"
            }}>
              <div style={{
                width: getProgress(order.status),
                background: "green",
                height: "100%",
                transition: "0.5s"
              }} />
            </div>

            {/* TRACK BUTTON */}
            <button
              onClick={() => navigate("/track", { state: order.orderId })}
              style={{
                marginTop: "10px",
                padding: "8px",
                background: "#ff9900",
                border: "none",
                cursor: "pointer",
                borderRadius: "5px",
                color: "white"
              }}
            >
              📍 Track Order
            </button>

            {/* ❌ CANCEL BUTTON (ONLY ADDITION) */}
            {order.status !== "Delivered" && order.status !== "Cancelled" && (
              <button
                onClick={() => cancelOrder(order.orderId)}
                style={{
                  marginTop: "10px",
                  padding: "8px",
                  background: "red",
                  border: "none",
                  cursor: "pointer",
                  borderRadius: "5px",
                  color: "white"
                }}
              >
                ❌ Cancel Order
              </button>
            )}

          </div>
        ))
      )}
    </div>
  );
}

export default Orders;