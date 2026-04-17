import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SellerLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const handleLogin = () => {
    const sellers = JSON.parse(localStorage.getItem("sellers")) || [];

    // ✅ FIX: REMOVE PASSWORD CHECK
    const seller = sellers.find(
      (s) => s.email === email
    );

    if (!seller) {
      return alert("Seller not found ❌");
    }

    // ❌ NOT APPROVED
    if (seller.status !== "Approved") {
      return alert("Waiting for admin approval ⏳");
    }

    // ✅ SAVE CURRENT SELLER
    localStorage.setItem("currentSeller", JSON.stringify(seller));

    alert("Login successful ✅");

    navigate("/seller-dashboard");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🔑 Seller Login</h2>

      <input
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)}
      /><br /><br />

      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default SellerLogin;