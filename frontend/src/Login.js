import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [step, setStep] = useState(1);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // 📲 SEND OTP
  const sendOtp = () => {
    if (!phone || phone.length !== 10) {
      alert("Enter valid 10-digit phone ❌");
      return;
    }

    setGeneratedOtp("1234");
    alert("OTP sent: 1234 ✅");
    setStep(2);
  };

  // 🔐 VERIFY OTP
  const verifyOtp = () => {
    if (otp !== generatedOtp) {
      alert("Invalid OTP ❌");
      return;
    }

    setStep(3);
  };

  // 👤 SAVE USER
  const saveUser = () => {
    if (!name || !email) {
      alert("Fill all details ❌");
      return;
    }

    // ✅ STORE PROPER USER OBJECT
    const userData = {
      name,
      email,
      phone
    };

    localStorage.setItem("user", JSON.stringify(userData));

    // 🔥 REDIRECT LOGIC (IMPORTANT FIX)
    const redirect = localStorage.getItem("redirectAfterLogin");

    if (redirect === "/address") {
      localStorage.removeItem("redirectAfterLogin");
      navigate("/address");
    } else {
      navigate("/");
    }
navigate("/"); // refresh navbar
  };

  return (
    <div style={container}>
      <div style={box}>
        <h2 style={{ textAlign: "center" }}>Login / Signup</h2>

        {step === 1 && (
          <>
            <input
              placeholder="Enter Phone Number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={input}
            />
            <button onClick={sendOtp} style={btn}>Send OTP</button>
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
            <button onClick={verifyOtp} style={btn}>Verify OTP</button>
          </>
        )}

        {step === 3 && (
          <>
            <input
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={input}
            />

            <input
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={input}
            />

            <button onClick={saveUser} style={btn}>Continue</button>
          </>
        )}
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

export default Login;