import React from "react";

function Careers() {
  return (
    <div style={{ padding: "30px", background: "#f4f4f4", minHeight: "100vh" }}>
      <h1>💼 Careers at SecureShop</h1>

      <div style={box}>
        <h2>🚀 Join Our Team</h2>
        <p>
          We are building the future of e-commerce. If you are passionate about
          tech, design, or business — join us!
        </p>
      </div>

      <div style={box}>
        <h3>🧑‍💻 Frontend Developer</h3>
        <p>React, UI/UX knowledge required</p>
      </div>

      <div style={box}>
        <h3>🛠 Backend Developer</h3>
        <p>Node.js, MongoDB, APIs</p>
      </div>

      <div style={box}>
        <h3>📩 Apply</h3>
        <p>Email us at: careers@secureshop.com</p>
      </div>
    </div>
  );
}

const box = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  marginTop: "20px"
};

export default Careers;