import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";



import Home from "./Home";
import ProductPage from "./ProductPage";
import Cart from "./Cart";
import Login from "./Login";
import Signup from "./Signup";
import Payment from "./Payment";
import AdminLogin from "./AdminLogin";

// 🔥 MENU PAGES
import Orders from "./Orders";
import Profile from "./Profile";
import Wishlist from "./Wishlist";
import Settings from "./Settings";
import Help from "./Help";

// 🔥 CHECKOUT FLOW
import Checkout from "./Checkout";
import Address from "./Address";
import OrderSuccess from "./OrderSuccess";

import TrackOrder from "./TrackOrder";
import AdminPanel from "./AdminPanal";
import Policy from "./Policy";
import Careers from "./Careers";
import SellerSignup from "./SellerSignup";
import SellerLogin from "./SellerLogin";
import SellerDashboard from "./SellerDashboard";

// 🔥 SELLER PAGES
const App = () => (
  <Router>


      <Routes>
        <Route path="/policy" element={<Policy />} />
       <Route path="/careers" element={<Careers />} />    
        <Route path="/track" element={<TrackOrder />} />
        <Route path="/adminPanal" element={<AdminPanel />} />
        <Route path="/adminLogin" element={<AdminLogin />} />
        <Route path="/sell" element={<SellerSignup />} />
       <Route path="/seller-login" element={<SellerLogin />} />
      <Route path="/seller-dashboard" element={<SellerDashboard />} />

        {/* MAIN */}
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductPage />} />
        <Route path="/cart" element={<Cart />} />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* MENU */}
        <Route path="/orders" element={<Orders />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/help" element={<Help />} />

        {/* CHECKOUT FLOW */}
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/address" element={<Address />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/success" element={<OrderSuccess />} />

      </Routes>

    </Router>
  )

export default App;