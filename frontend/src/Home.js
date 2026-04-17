import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Slider from "react-slick";
import { products as data } from "./assets/assets";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Home() {
 
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [maxPrice, setMaxPrice] = useState(100000);
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();
  const link = {
  cursor: "pointer",
  color: "white",
  marginTop: "5px"
};

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 500
  };

  useEffect(() => {
    const adminProducts = JSON.parse(localStorage.getItem("products")) || [];
    setProducts([...data, ...adminProducts]);

    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    setCartCount(cart.length);
  }, []);

  const filteredProducts = products
    .filter(p => category === "All" ? true : p.category === category)
    .filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    .filter(p => p.price <= maxPrice);

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    setCartCount(cart.length);
    alert("Added to cart 🛒");
  };

  const buyNow = (product) => {
    const user = localStorage.getItem("user");

    localStorage.setItem("buyNowProduct", JSON.stringify(product));
    localStorage.removeItem("cartCheckout");

    if (!user) {
      localStorage.setItem("redirectAfterLogin", "/address");
      navigate("/login");
      return;
    }

    navigate("/address");
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload();
  };

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div>

      {/* 🔥 NAVBAR (RESTORED) */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: "#232f3e",
        color: "white",
        padding: "10px 20px"
      }}>

        {/* MENU */}
        <div onClick={() => setMenuOpen(!menuOpen)} style={{ cursor: "pointer", fontSize: "22px" }}>
          ☰
        </div>

        <h2 onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
          🛒 SecureShopAI
        </h2>

        <p onClick={() => navigate("/orders")} style={{ cursor: "pointer" }}>
          📦 My Orders
        </p>

        <p onClick={() => navigate("/track")} style={{ cursor: "pointer" }}>
          📍 Track Order
        </p>

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "35%",
            padding: "6px",
            borderRadius: "5px",
            border: "none"
          }}
        />

        {/* ✅ AUTH FIX ONLY */}
        <div style={{ display: "flex", gap: "15px" }}>
          {user ? (
            <>
              <div
                onClick={() => navigate("/profile")}
                style={{ cursor: "pointer" }}
              >
                👤 {user.name || "Account"}
              </div>

              <div
                onClick={handleLogout}
                style={{ cursor: "pointer", color: "red" }}
              >
                Logout
              </div>
            </>
          ) : (
            <>
              <div onClick={() => navigate("/login")} style={{ cursor: "pointer" }}>
                👤 Login
              </div>

              <div onClick={() => navigate("/signup")} style={{ cursor: "pointer" }}>
                ✍️ Signup
              </div>
            </>
          )}

          <div onClick={() => navigate("/cart")} style={{ cursor: "pointer" }}>
            🛒 Cart ({cartCount})
          </div>
        </div>
      </div>

      {/* 🔥 SIDEBAR MENU (UNCHANGED) */}
      {menuOpen && (
        <div style={{
          position: "fixed",
          top: "0",
          left: "0",
          width: "260px",
          height: "100%",
          background: "white",
          boxShadow: "2px 0 5px rgba(0,0,0,0.3)",
          padding: "20px",
          zIndex: 1000
        }}>
          <h3>☰ Menu</h3>

          <p onClick={() => navigate("/orders")}>📦 My Orders</p>
          <p onClick={() => navigate("/profile")}>👤 My Profile</p>
          <p onClick={() => navigate("/wishlist")}>❤️ Wishlist</p>
          <p onClick={() => navigate("/cart")}>🛒 Cart</p>

          <hr />

          {!user && (
            <>
              <p onClick={() => navigate("/login")}>🔑 Login</p>
              <p onClick={() => navigate("/signup")}>✍️ Signup</p>
              <hr />
            </>
          )}

          <p onClick={() => navigate("/settings")}>⚙️ Settings</p>
          <p onClick={() => navigate("/help")}>❓ Help</p>

          {user && (
            <>
              <hr />
              <p onClick={handleLogout} style={{ color: "red" }}>🚪 Logout</p>
            </>
          )}

          <button onClick={() => setMenuOpen(false)}>Close</button>
        </div>
      )}

      {/* 🔥 SLIDER */}
      <Slider {...settings}>
        <div>
          <img
            src="https://images.unsplash.com/photo-1607083206968-13611e3d76db"
            alt=""
            style={{ width: "100%", height: "300px", objectFit: "cover" }}
          />
        </div>
      </Slider>

      {/* 🔥 MAIN (UNCHANGED) */}
      <div style={{ display: "flex" }}>

        {/* FILTER BACK (RESTORED) */}
        <div style={{ width: "250px", padding: "20px", background: "#f3f3f3" }}>
          <h3>Filters</h3>

          <h4>Category</h4>
          {["All", "Shoes", "Electronics", "Clothes"].map(cat => (
            <p key={cat} onClick={() => setCategory(cat)} style={{ cursor: "pointer" }}>
              {cat}
            </p>
          ))}

          <h4>Max Price</h4>
          <input
            type="range"
            min="0"
            max="100000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />
          <p>₹ {maxPrice}</p>
        </div>

        {/* PRODUCTS */}
        <div style={{
          flex: 1,
          padding: "20px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px"
        }}>
          {filteredProducts.map((p) => (
            <div key={p._id} style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              overflow: "hidden",
              background: "white"
            }}>
              <img src={p.image} alt=""
                style={{ width: "100%", height: "200px", objectFit: "cover" }} />

              <div style={{ padding: "10px" }}>
                <h3>{p.name}</h3>
                <p>₹ {p.price}</p>

                <button onClick={() => navigate(`/product/${p._id}`)}>
                  View Product
                </button>

                <button onClick={() => addToCart(p)}>
                  Add to Cart
                </button>

                <button onClick={() => buyNow(p)}>
                  Buy Now
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 🔥 FOOTER (RESTORED) */}
      <div style={{ background: "#232f3e", color: "white", padding: "30px", marginTop: "40px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
          <div>
            <h3>About</h3>
            <p>About Us</p>
          </div>
          <div>
            <h3>Contact</h3>
            <p>Email: support@secureshopai.com</p>
          </div>
          <div>
            <h3>Help</h3>
            <p>Support</p>
          </div>
          <div style={{
  background: "#111",
  color: "white",
  padding: "20px",
  marginTop: "40px"
}}>
  <h3>🛒 SecureShop</h3>

  <p style={link} onClick={() => navigate("/sell")}>
    Become a Seller
  </p>

  <p style={link} onClick={() => navigate("/policy")}>
    Policies
  </p>

  <p style={link} onClick={() => navigate("/careers")}>
    Careers
  </p>
</div>
        </div>
      </div>

    </div>
  );
}

export default Home;