import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const [items, setItems] = useState([]);
  const [method, setMethod] = useState("");
  const [loading, setLoading] = useState(false);

  // ============================
  // 🔥 LOAD DATA (FIXED)
  // ============================
  useEffect(() => {
    const user = localStorage.getItem("user");

    if (!user) {
      alert("Please login first 🔐");
      navigate("/login");
      return;
    }

    const stateData = location.state;
    const buyNow = JSON.parse(localStorage.getItem("buyNowProduct"));
    const cartCheckout = JSON.parse(localStorage.getItem("cartCheckout"));
    const fullCart = JSON.parse(localStorage.getItem("cart")) || []; // ✅ NEW

    let finalItems = [];

    // ✅ PRIORITY: cartCheckout → full cart → buy now
    if (cartCheckout && cartCheckout.length > 0) {
      finalItems = cartCheckout;
    } 
    else if (fullCart && fullCart.length > 0) {   // ✅ FIX HERE
      finalItems = fullCart.map(p => ({
        name: p.name,
        price: p.price,
        image: Array.isArray(p.image) ? p.image[0] : p.image,
        qty: p.qty || 1
      }));
    } 
    else if (stateData || buyNow) {
      const p = stateData || buyNow;

      finalItems = [{
        name: p.name,
        price: p.price,
        image: Array.isArray(p.image) ? p.image[0] : p.image,
        qty: 1
      }];
    }

    if (finalItems.length === 0) {
      alert("No product found ❌");
      navigate("/");
    } else {
      setItems(finalItems);
    }

    const address = JSON.parse(localStorage.getItem("address"));
    if (!address || !address.fullName) {
      alert("Please add address first 📍");
      navigate("/address");
    }

  }, [location, navigate]);

  if (items.length === 0) return <h2>Loading...</h2>;

  const delivery = 50;

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const total = subtotal + delivery;

  // ============================
  // 💳 ONLINE PAYMENT (RAZORPAY)
  // ============================
  const handleOnlinePayment = async () => {
    try {
      setLoading(true);

      const res = await fetch("http://localhost:5001/api/payment/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ amount: total })
      });

      const data = await res.json();

      if (!data.success) {
        alert("Order creation failed ❌");
        setLoading(false);
        return;
      }

      if (!window.Razorpay) {
        alert("Razorpay not loaded ❌");
        setLoading(false);
        return;
      }

      const order = data.order;

      const options = {
        key: "rzp_test_SblyLsaNYUDywS",
        amount: order.amount,
        currency: "INR",
        name: "SecureShopAI",
        description: "Order Payment",
        order_id: order.id,

        handler: async function (response) {
          try {
            const address = JSON.parse(localStorage.getItem("address"));
            const user = localStorage.getItem("user");

            const verifyRes = await fetch("http://localhost:5001/api/payment/verify-payment", {
              method: "POST",
              headers: {
                "Content-Type": "application/json"
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                items,
                total,
                user,
                address
              })
            });

            const verifyData = await verifyRes.json();

            if (verifyData.success) {
              alert("Payment Successful ✅");

              localStorage.removeItem("cart");
              localStorage.removeItem("cartCheckout");
              localStorage.removeItem("buyNowProduct");

              navigate("/orders");
            } else {
              alert("Payment verification failed ❌");
            }

          } catch (err) {
            console.log(err);
            alert("Verification error ❌");
          }
        },

        modal: {
          ondismiss: function () {
            alert("Payment cancelled ❌");
          }
        },

        theme: {
          color: "#3399cc"
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();

      setLoading(false);

    } catch (err) {
      console.log(err);
      alert("Payment Failed ❌");
      setLoading(false);
    }
  };

  // ============================
  // 🚚 COD
  // ============================
  const handleCOD = async () => {
    try {
      const address = JSON.parse(localStorage.getItem("address"));
      const user = localStorage.getItem("user");

      const fixedItems = items.map(item => ({
        ...item,
        image: Array.isArray(item.image) ? item.image[0] : item.image
      }));

      const res = await fetch("http://localhost:5001/api/payment/cod", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          items: fixedItems,
          total,
          user,
          address
        })
      });

      const data = await res.json();

      if (data.success) {
        alert("Order placed with COD 🚚");

        localStorage.removeItem("cart");
        localStorage.removeItem("cartCheckout");
        localStorage.removeItem("buyNowProduct");

        navigate("/orders");
      } else {
        alert(data.message || "COD failed ❌");
      }

    } catch (err) {
      console.log(err);
      alert("COD error ❌");
    }
  };

  // ============================
  // 🚀 PROCEED
  // ============================
  const handleProceed = () => {
    if (!method) {
      alert("Select payment method ⚠️");
      return;
    }

    if (loading) return;

    if (method === "online") {
      handleOnlinePayment();
    } else if (method === "cod") {
      handleCOD();
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>💳 Payment</h2>

      <h3>Total: ₹ {total}</h3>

      <div onClick={() => setMethod("online")} style={{
        border: method === "online" ? "2px solid green" : "1px solid #ccc",
        padding: "10px",
        margin: "10px",
        cursor: "pointer"
      }}>
        💳 UPI / Card / Net Banking
      </div>

      <div onClick={() => setMethod("cod")} style={{
        border: method === "cod" ? "2px solid green" : "1px solid #ccc",
        padding: "10px",
        margin: "10px",
        cursor: "pointer"
      }}>
        🚚 Cash on Delivery
      </div>

      <button onClick={handleProceed} disabled={loading}>
        {loading ? "Processing..." : "Proceed"}
      </button>
    </div>
  );
}

export default Payment;