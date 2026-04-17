import React from "react";
import { useNavigate } from "react-router-dom";

function Auth() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Welcome to SecureShopAI</h2>

      <button onClick={() => navigate("/login")} style={{ margin: "10px", padding: "10px" }}>
        Login
      </button>

      <button onClick={() => navigate("/signup")} style={{ margin: "10px", padding: "10px" }}>
        Signup
      </button>
    </div>
  );
}

export default Auth;