import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = JSON.parse(localStorage.getItem("user"));

  // 🔐 LOGIN CHECK
  useEffect(() => {
    if (!user) {
      alert("Please login first ❌");
      navigate("/login");
      return;
    }
  }, [user, navigate]);

  // 🔥 FETCH ORDERS (SAME AS Orders.js)
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const userId = user?.phone || user?.email;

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
    };

    if (user) fetchOrders();
  }, [user]);

  // 🚪 LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload();
  };

  if (!user) return null;

  return (
    <div style={{ padding: "20px", background: "#f3f3f3", minHeight: "100vh" }}>

      {/* 👤 USER INFO */}
      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "20px"
      }}>
        <h2>👤 My Profile</h2>

        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Phone:</strong> {user?.phone}</p>
        <p><strong>Email:</strong> {user?.email}</p>

        <button
          onClick={handleLogout}
          style={{
            marginTop: "15px",
            padding: "10px",
            background: "red",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Logout
        </button>
      </div>

      {/* 📦 ORDERS */}
      <div style={{
        background: "white",
        padding: "20px",
        borderRadius: "10px"
      }}>
        <h3>📦 My Orders</h3>

        {loading ? (
          <p>Loading...</p>
        ) : orders.length === 0 ? (
          <p>No orders yet</p>
        ) : (
          orders.map((o) => (
            <div key={o._id} style={{
              border: "1px solid #ddd",
              padding: "10px",
              marginTop: "10px",
              borderRadius: "5px"
            }}>
              <p><strong>Order ID:</strong> {o.orderId}</p>
              <p><strong>Total:</strong> ₹ {o.total}</p>

              {/* 🔥 TRACK BUTTON FIXED */}
              <button
                onClick={() => navigate("/track", { state: o.orderId })}
                style={{
                  padding: "6px",
                  background: "green",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                  marginTop: "5px"
                }}
              >
                📍 Track Order
              </button>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default Profile;