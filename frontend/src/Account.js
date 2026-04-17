import React from "react";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const orders = JSON.parse(localStorage.getItem("orders")) || [];

  return (
    <div style={{ padding: "20px" }}>
      <h2>👤 My Profile</h2>

      <p><strong>Name:</strong> {user?.name}</p>
      <p><strong>Phone:</strong> {user?.phone}</p>
      <p><strong>Email:</strong> {user?.email}</p>

      <h3 style={{ marginTop: "30px" }}>📦 My Orders</h3>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((o, i) => (
          <div key={i} style={{
            border: "1px solid #ddd",
            padding: "10px",
            marginTop: "10px"
          }}>
            <p>Order ID: {o.orderId}</p>
            <p>Total: ₹ {o.total}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default Profile;