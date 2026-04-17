import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function VerifyOTP() {
  const [otp, setOtp] = useState("");
  const navigate = useNavigate();

  const verify = () => {
    if (otp === "1234") {
      alert("OTP Verified ✅");
      navigate("/details");
    } else {
      alert("Wrong OTP ❌");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Verify OTP</h2>

      <input
        placeholder="Enter OTP"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
      />

      <br /><br />

      <button onClick={verify}>Verify</button>
    </div>
  );
}

export default VerifyOTP;