import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState(1);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  // 📲 SEND OTP
  const sendOtp = () => {
    if (!phone) return alert("Enter phone number");
    alert("Demo OTP = 123456");
    setStep(2);
  };

  // 🔐 VERIFY OTP
  const verifyOtp = () => {
    if (otp === "123456") {
      setStep(3);
    } else {
      alert("Wrong OTP ❌");
    }
  };

  // 👤 SAVE USER
  const saveUser = () => {
    if (!name || !email) {
      return alert("Please fill all details");
    }

    const userData = {
      name,
      email,
      phone
    };

    // ✅ FIX: same format as login
    localStorage.setItem("user", JSON.stringify(userData));

    alert("Account Created ✅");

    // 🔥 IMPORTANT FIX: go to HOME not address
    navigate("/");

    window.location.reload(); // update navbar
  };

  return (
    <div style={container}>
      <div style={box}>
        <h2 style={{ textAlign: "center" }}>
          Create Account 📝
        </h2>

        {step === 1 && (
          <>
            <input
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={input}
            />

            <button onClick={sendOtp} style={btn}>
              Send OTP
            </button>
          </>
        )}

        {step === 2 && (
          <>
            <input
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              style={input}
            />

            <button onClick={verifyOtp} style={btn}>
              Verify OTP
            </button>
          </>
        )}

        {step === 3 && (
          <>
            <input
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={input}
            />

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={input}
            />

            <button onClick={saveUser} style={btn}>
              Continue
            </button>
          </>
        )}
      </div>
    </div>
  );
}

const container = {
  minHeight: "100vh",
  background: "#f3f3f3",
  display: "flex",
  justifyContent: "center",
  alignItems: "center"
};

const box = {
  background: "white",
  padding: "30px",
  borderRadius: "10px",
  width: "350px"
};

const input = {
  padding: "10px",
  width: "100%",
  marginBottom: "15px",
  borderRadius: "5px",
  border: "1px solid #ccc"
};

const btn = {
  width: "100%",
  padding: "10px",
  background: "#ff9900",
  border: "none",
  borderRadius: "5px",
  fontWeight: "bold",
  cursor: "pointer"
};

export default Signup;