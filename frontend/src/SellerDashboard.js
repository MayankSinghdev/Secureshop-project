import React, { useState, useEffect } from "react";

function SellerDashboard() {
  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
    category: ""
  });

  const [seller, setSeller] = useState(null);
  const [myProducts, setMyProducts] = useState([]);

  // ✅ CHECK SELLER ACCESS
  useEffect(() => {
    const storedSeller = JSON.parse(localStorage.getItem("currentSeller"));

    if (!storedSeller) {
      alert("Please login as seller ❌");
      window.location.href = "/";
      return;
    }

    if (storedSeller.status !== "Approved") {
      alert("Seller not approved yet ❌");
      window.location.href = "/";
      return;
    }

    setSeller(storedSeller);

    // ✅ LOAD SELLER PRODUCTS
    const allProducts = JSON.parse(localStorage.getItem("products")) || [];
    const sellerProducts = allProducts.filter(
      (p) => p.sellerEmail === storedSeller.email
    );
    setMyProducts(sellerProducts);

  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addProduct = () => {
    if (!form.name || !form.price || !form.image) {
      return alert("Fill all fields ❌");
    }

    const products = JSON.parse(localStorage.getItem("products")) || [];

    const newProduct = {
      ...form,
      _id: Date.now().toString(),
      sellerEmail: seller?.email
    };

    products.push(newProduct);
    localStorage.setItem("products", JSON.stringify(products));

    alert("Product Added ✅");

    // ✅ UPDATE UI INSTANTLY
    setMyProducts([...myProducts, newProduct]);

    setForm({ name: "", price: "", image: "", category: "" });
  };

  // ⛔ WAIT UNTIL SELLER LOAD
  if (!seller) return null;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>

      {/* SIDEBAR */}
      <div style={{
        width: "250px",
        background: "#232f3e",
        color: "white",
        padding: "20px"
      }}>
        <h2>🛍 Seller Panel</h2>

        <p><b>{seller.storeName}</b></p>
        <p>{seller.email}</p>

        <hr />

        <p>📦 My Products</p>
        <p>➕ Add Product</p>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, padding: "20px", background: "#f3f3f3" }}>

        {/* HEADER */}
        <div style={{
          background: "white",
          padding: "15px",
          borderRadius: "10px",
          marginBottom: "20px"
        }}>
          <h2>Welcome, {seller.name} 👋</h2>
          <p>Manage your products like Amazon seller</p>
        </div>

        {/* ADD PRODUCT */}
        <div style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          marginBottom: "20px"
        }}>
          <h3>Add New Product</h3>

          <input name="name" placeholder="Product Name" value={form.name} onChange={handleChange} style={input} />
          <input name="price" placeholder="Price" value={form.price} onChange={handleChange} style={input} />
          <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} style={input} />
          <input name="category" placeholder="Category" value={form.category} onChange={handleChange} style={input} />

          <button onClick={addProduct} style={btn}>Add Product</button>
        </div>

        {/* PRODUCT LIST */}
        <div>
          <h3>📦 Your Products</h3>

          {myProducts.length === 0 ? (
            <p>No products added yet</p>
          ) : (
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: "15px"
            }}>
              {myProducts.map((p) => (
                <div key={p._id} style={{
                  background: "white",
                  padding: "10px",
                  borderRadius: "10px"
                }}>
                  <img
                    src={p.image}
                    alt=""
                    style={{
                      width: "100%",
                      height: "150px",
                      objectFit: "cover",
                      borderRadius: "8px"
                    }}
                  />

                  <h4>{p.name}</h4>
                  <p>₹ {p.price}</p>
                  <p style={{ fontSize: "12px", color: "gray" }}>{p.category}</p>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

// 🎨 STYLES
const input = {
  width: "100%",
  padding: "10px",
  margin: "10px 0",
  borderRadius: "5px",
  border: "1px solid #ccc"
};

const btn = {
  padding: "10px",
  background: "#ff9900",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  color: "white",
  fontWeight: "bold"
};

export default SellerDashboard;