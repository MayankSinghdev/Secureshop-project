import React from "react";

function OrderSuccess() {
  const order = JSON.parse(localStorage.getItem("lastOrder"));

  return (
    <div style={{ padding: "20px" }}>
      <h2>✅ Order Placed Successfully!</h2>

      {order && (
        <>
          <p><b>Order ID:</b> {order.id}</p>
          <p><b>Payment:</b> {order.payment}</p>
          <p><b>Address:</b> {order.address}</p>
        </>
      )}
    </div>
  );
}

export default OrderSuccess;