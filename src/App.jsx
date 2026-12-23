import React from "react";
import { BrowserRouter, Routes, Route, NavLink, Navigate } from "react-router-dom";

import LandingPage from "./pages/LandingPage.jsx";
import AboutApp from "./pages/AboutApp.jsx";
import TermsAndConditions from "./pages/TermsAndConditions.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import DeleteAccount from "./pages/DeleteAccount.jsx";

import { CartProvider } from "./shop/CartContext.jsx";
import ShopLayout from "./shop/ShopLayout.jsx";
import Store from "./shop/pages/Store.jsx";
import Product from "./shop/pages/Product.jsx";
import Cart from "./shop/pages/Cart.jsx";
import Checkout from "./shop/pages/Checkout.jsx";
import OrderSuccess from "./shop/pages/OrderSuccess.jsx";
import Orders from "./shop/pages/Orders.jsx";
import { ContactUs, Terms, Privacy, Refunds, Shipping } from "./shop/pages/Policies.jsx";

const navStyles = `
  .app-nav {
    display: flex;
    gap: 4px;
    flex-wrap: wrap;
    background: #0088cc;
    padding: 12px 20px;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  }

  .app-nav a {
    color: #ffffff;
    text-decoration: none;
    font-size: 14px;
    font-weight: 600;
    padding: 8px 14px;
    border-radius: 6px;
    opacity: 0.85;
  }

  .app-nav a:hover {
    opacity: 1;
    background: rgba(255, 255, 255, 0.15);
  }

  .app-nav a.active {
    opacity: 1;
    background: rgba(255, 255, 255, 0.25);
  }
`;

function AppNav() {
  return (
    <nav className="app-nav">
      <style>{navStyles}</style>
      <NavLink to="/about" className={({ isActive }) => (isActive ? "active" : "")}>
        About
      </NavLink>
      <NavLink to="/terms" className={({ isActive }) => (isActive ? "active" : "")}>
        Terms & Conditions
      </NavLink>
      <NavLink to="/privacy" className={({ isActive }) => (isActive ? "active" : "")}>
        Privacy Policy
      </NavLink>
      <NavLink to="/delete-account" className={({ isActive }) => (isActive ? "active" : "")}>
        Delete Account
      </NavLink>
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      {/* <AppNav /> */}
      <CartProvider>
      <Routes>
        {/* Website shop */}
        <Route element={<ShopLayout />}>
          <Route path="/" element={<Store />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success/:orderId" element={<OrderSuccess />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/shop/terms" element={<Terms />} />
          <Route path="/shop/privacy-policy" element={<Privacy />} />
          <Route path="/cancellation-refund" element={<Refunds />} />
          <Route path="/shipping-policy" element={<Shipping />} />
        </Route>

        {/* Telebook app pages */}
        <Route path="/home" element={<LandingPage />} />
        <Route path="/download" element={<LandingPage />} />
        <Route path="/about" element={<AboutApp />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/delete-account" element={<DeleteAccount />} />
        {/* Backend ke system-config me yahi URLs hain */}
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
        {/* App ke share links: pehle ki tarah app wala page dikhe, store nahi */}
        <Route path="/u/*" element={<LandingPage />} />
        <Route path="/c/*" element={<LandingPage />} />
        <Route path="/g/*" element={<LandingPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </CartProvider>
    </BrowserRouter>
  );
}
