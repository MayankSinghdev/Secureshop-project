import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Address() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    addressLine: "",
    city: "",
    state: "",
    pincode: ""
  });

  // 🔐 CHECK LOGIN + PRODUCT
  useEffect(() => {
    const user = localStorage.getItem("user");
    const product = localStorage.getItem("buyNowProduct");
    const cart = localStorage.getItem("cartCheckout");

    if (!user) {
      alert("Please login first 🔐");
      navigate("/login");
      return;
    }

    if (!product && !cart) {
      alert("No product selected ❌");
      navigate("/");
    }
  }, [navigate]);

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  // ✅ SAVE ADDRESS (🔥 FINAL FIX)
  const saveAddress = () => {
    const { fullName, phone, addressLine, city, state, pincode } = form;

    if (!fullName || !phone || !addressLine || !city || !state || !pincode) {
      return alert("Please fill all fields ❌");
    }

    if (phone.length !== 10) {
      return alert("Enter valid 10-digit phone number ❌");
    }

    if (pincode.length !== 6) {
      return alert("Enter valid 6-digit pincode ❌");
    }

    // 🔥 FINAL CLEAN OBJECT
    const finalAddress = {
      fullName,
      phone,
      addressLine,
      city,
      state,
      pincode
    };

    // 🔥 SAVE PROPERLY
    localStorage.setItem("address", JSON.stringify(finalAddress));

    // 🔍 DEBUG (you can remove later)
    console.log("SAVED ADDRESS:", finalAddress);

    navigate("/payment");
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f3f3",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <div style={{
        background: "white",
        padding: "30px",
        borderRadius: "10px",
        width: "400px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
          Delivery Address 📍
        </h2>

        <label>Full Name</label>
        <input
          value={form.fullName}
          onChange={(e) => handleChange("fullName", e.target.value)}
          style={inputStyle}
        />

        <label>Mobile Number</label>
        <input
          value={form.phone}
          onChange={(e) => handleChange("phone", e.target.value)}
          style={inputStyle}
        />

        <label>Full Address</label>
        <input
          value={form.addressLine}
          onChange={(e) => handleChange("addressLine", e.target.value)}
          placeholder="House, Street, Area"
          style={inputStyle}
        />

        <label>City</label>
        <input
          value={form.city}
          onChange={(e) => handleChange("city", e.target.value)}
          style={inputStyle}
        />

        <label>State</label>
        <input
          value={form.state}
          onChange={(e) => handleChange("state", e.target.value)}
          style={inputStyle}
        />

        <label>Pincode</label>
        <input
          value={form.pincode}
          onChange={(e) => handleChange("pincode", e.target.value)}
          style={inputStyle}
        />

        <button
          onClick={saveAddress}
          style={{
            width: "100%",
            padding: "12px",
            background: "#ff9900",
            border: "none",
            borderRadius: "5px",
            fontWeight: "bold",
            cursor: "pointer",
            marginTop: "15px"
          }}
        >
          Continue to Payment
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "10px",
  width: "100%",
  marginBottom: "12px",
  borderRadius: "5px",
  border: "1px solid #ccc"
};

export default Address;