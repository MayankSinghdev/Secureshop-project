import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function SellerSignup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    storeName: "",
    address: ""
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.email || !form.phone || !form.storeName) {
      return alert("Fill all details ❌");
    }

    let sellers = JSON.parse(localStorage.getItem("sellers")) || [];

    // ✅ PREVENT DUPLICATE
    const exists = sellers.find(s => s.email === form.email);
    if (exists) {
      return alert("Seller already exists ❌");
    }

    // ✅ ADD STATUS
    const newSeller = {
      ...form,
      status: "Pending"
    };

    sellers.push(newSeller);
    localStorage.setItem("sellers", JSON.stringify(sellers));

    // ✅🔥 IMPORTANT FIX
    localStorage.setItem("seller", JSON.stringify(newSeller));

    alert("Seller Account Created. Wait for approval ⏳");

    navigate("/seller-login");
  };

  return (
    <div style={container}>
      <div style={box}>
        <h2>🛍 Become a Seller</h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} style={input} />
        <input name="email" placeholder="Email" onChange={handleChange} style={input} />
        <input name="phone" placeholder="Phone" onChange={handleChange} style={input} />
        <input name="storeName" placeholder="Store Name" onChange={handleChange} style={input} />
        <input name="address" placeholder="Address" onChange={handleChange} style={input} />

        <button onClick={handleSubmit} style={btn}>
          Create Seller Account
        </button>
      </div>
    </div>
  );
}

const container = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f3f3f3"
};

const box = {
  background: "white",
  padding: "30px",
  borderRadius: "10px",
  width: "350px"
};

const input = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "5px",
  border: "1px solid #ccc"
};

const btn = {
  width: "100%",
  padding: "12px",
  background: "#ff9900",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  fontWeight: "bold"
};

export default SellerSignup;