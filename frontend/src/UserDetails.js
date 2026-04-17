import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function UserDetails() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const navigate = useNavigate();

  const save = () => {
    localStorage.setItem("user", JSON.stringify({ name, address }));
    alert("Signup Complete 🎉");

    navigate("/");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Enter Details</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <br /><br />
      <input placeholder="Address" onChange={(e) => setAddress(e.target.value)} />

      <br /><br />

      <button onClick={save}>Continue</button>
    </div>
  );
}

export default UserDetails;