import React from "react";

function Policy() {
  return (
    <div style={{ padding: "30px", background: "#f4f4f4", minHeight: "100vh" }}>
      <h1>📜 SecureShop Policies</h1>

      <section style={box}>
        <h2>🔒 Privacy Policy</h2>
        <p>
          We collect basic user details like name, email, and phone for order processing.
          Your data is never sold or shared with third parties.
        </p>
      </section>

      <section style={box}>
        <h2>🚚 Shipping Policy</h2>
        <p>
          Orders are processed within 24-48 hours. Delivery usually takes 3-7 days
          depending on your location.
        </p>
      </section>

      <section style={box}>
        <h2>🔁 Return & Refund</h2>
        <p>
          You can return products within 7 days if damaged or incorrect.
          Refunds are processed within 3-5 working days.
        </p>
      </section>

      <section style={box}>
        <h2>❌ Cancellation Policy</h2>
        <p>
          Orders can be cancelled before shipping. Once shipped, cancellation is not allowed.
        </p>
      </section>

      <section style={box}>
        <h2>💳 Payment Policy</h2>
        <p>
          We support UPI, Cards, Net Banking, and Cash on Delivery.
        </p>
      </section>

    </div>
  );
}

const box = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  marginTop: "20px"
};

export default Policy;