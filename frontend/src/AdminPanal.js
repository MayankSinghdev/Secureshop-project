import React, { useEffect, useState } from "react";

function AdminPanel() {
  const [tab, setTab] = useState("dashboard");

  // ✅ FIX: ADD MISSING STATES
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [sellers, setSellers] = useState([]);
  const [loading, setLoading] = useState(false);

  /*const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
    category: ""
  });*/

  // 🔐 ADMIN PROTECTION
  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");

    if (isAdmin !== "true") {
      window.location.href = "/admin-login";
    }
  }, []);

  // 🔥 LOAD DATA
  useEffect(() => {
    const storedSellers = JSON.parse(localStorage.getItem("sellers")) || [];
    setSellers(storedSellers);

    fetchProducts();
    fetchOrders();
    fetchUsers();
  }, []);

  // =========================
  // 🟢 FETCH PRODUCTS
  // =========================
  const fetchProducts = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // 🟢 FETCH ORDERS
  // =========================
  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5001/api/orders/admin/all");
      const data = await res.json();
      setOrders(data.orders || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // 🟢 FETCH USERS
  // =========================
  const fetchUsers = async () => {
    try {
      const res = await fetch("http://localhost:5001/api/auth/users");
      const data = await res.json();
      setUsers(data.users || []);
    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // 🟢 HANDLE INPUT
  // =========================
 /* const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };*/

  // =========================
  // 🟢 ADD PRODUCT
  // =========================
 /* const handleAddProduct = async () => {
    if (!form.name || !form.price || !form.image) {
      return alert("Fill all fields ❌");
    }

    try {
      await fetch("http://localhost:5001/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      alert("Product Added ✅");
      setForm({ name: "", price: "", image: "", category: "" });
      fetchProducts();

    } catch (err) {
      console.log(err);
      alert("Error ❌");
    }
  };*/

  // =========================
  // 🟢 DELETE PRODUCT
  // =========================
  /*const handleDeleteProduct = async (id) => {
    try {
      await fetch(`http://localhost:5001/api/products/${id}`, {
        method: "DELETE"
      });

      fetchProducts();
    } catch (err) {
      console.log(err);
    }
  };*/

  // =========================
  // 🔥 UPDATE ORDER STATUS
  // =========================
  const updateOrderStatus = async (id, status) => {
    try {
      const res = await fetch(
        `http://localhost:5001/api/orders/admin/status/${id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({ status })
        }
      );

      const data = await res.json();

      if (data.success) {
        fetchOrders();
      } else {
        alert("Update failed ❌");
      }

    } catch (err) {
      console.log(err);
    }
  };

  // =========================
  // ✅ SELLER APPROVE / REJECT
  // =========================
  const handleSellerStatus = (index, status) => {
    let updated = [...sellers];

    updated[index].status = status;

    setSellers(updated);
    localStorage.setItem("sellers", JSON.stringify(updated));

    alert(`Seller ${status} ✅`);
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* SIDEBAR */}
      <div style={{
        width: "240px",
        background: "#111",
        color: "white",
        padding: "20px"
      }}>
        <h2>🛠 Admin</h2>

        <p onClick={() => setTab("dashboard")} style={menu}>📊 Dashboard</p>
        <p onClick={() => setTab("products")} style={menu}>🛍 Products</p>
        <p onClick={() => setTab("orders")} style={menu}>📦 Orders</p>
        <p onClick={() => setTab("users")} style={menu}>👤 Users</p>
        <p onClick={() => setTab("sellers")} style={menu}>🛍 Sellers</p>
      </div>

      {/* CONTENT */}
      <div style={{ flex: 1, padding: "20px", background: "#f4f4f4" }}>

        {/* DASHBOARD */}
        {tab === "dashboard" && (
          <div>
            <h2>📊 Dashboard</h2>

            <div style={{ display: "flex", gap: "20px" }}>
              <div style={card}><h3>Products</h3><p>{products.length}</p></div>
              <div style={card}><h3>Orders</h3><p>{orders.length}</p></div>
              <div style={card}><h3>Users</h3><p>{users.length}</p></div>
            </div>
          </div>
        )}

        {/* SELLERS */}
        {tab === "sellers" && (
          <div>
            <h2>🛍 Sellers</h2>

            {sellers.length === 0 ? (
              <p>No sellers yet</p>
            ) : (
              sellers.map((s, i) => (
                <div key={i} style={item}>
                  <p><b>{s.name}</b></p>
                  <p>{s.email}</p>
                  <p>Status: <b>{s.status || "Pending"}</b></p>

                  <button onClick={() => handleSellerStatus(i, "Approved")}>
                    Approve
                  </button>

                  <button onClick={() => handleSellerStatus(i, "Rejected")}>
                    Reject
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* ORDERS */}
        {tab === "orders" && (
          <div>
            <h2>📦 Orders Management</h2>

            {loading ? <p>Loading...</p> : orders.map(o => (
              <div key={o._id} style={item}>
                <p><b>{o.orderId}</b></p>
                <p>₹ {o.total}</p>

                <p>Status: <b>{o.status}</b></p>

                <select
                  value={o.status}
                  onChange={(e) => updateOrderStatus(o._id, e.target.value)}
                >
                  <option>Ordered</option>
                  <option>Shipped</option>
                  <option>Out for Delivery</option>
                  <option>Delivered</option>
                  <option>Cancelled</option>
                </select>
              </div>
            ))}
          </div>
        )}

        {/* USERS */}
        {tab === "users" && (
          <div>
            <h2>👤 Users</h2>

            {users.map(u => (
              <div key={u._id} style={item}>
                <p>{u.email}</p>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

// 🎨 STYLES
const menu = { cursor: "pointer", marginTop: "10px" };

const card = {
  background: "white",
  padding: "20px",
  borderRadius: "10px",
  flex: 1
};

const item = {
  background: "white",
  padding: "10px",
  marginTop: "10px",
  borderRadius: "5px"
};

export default AdminPanel;