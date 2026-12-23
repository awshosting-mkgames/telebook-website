import React, { useEffect, useState } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "./CartContext.jsx";
import { SHOP } from "./config.js";
import { CATEGORIES, SHIPPING, rupees } from "./products.js";
import "./shop.css";

const categoryUrl = (c) => `/?category=${encodeURIComponent(c)}`;

export default function ShopLayout() {
  const { count } = useCart();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const [term, setTerm] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = SHOP.name;
    setTerm(new URLSearchParams(search).get("q") || "");
    return () => {
      document.title = "Telebook";
    };
  }, [pathname, search]);

  const onSearch = (e) => {
    e.preventDefault();
    navigate(term.trim() ? `/?q=${encodeURIComponent(term.trim())}` : "/");
  };

  const current = new URLSearchParams(search).get("category");

  return (
    <div className="shop">
      <div className="topbar">Free shipping across India on orders of {rupees(SHIPPING.freeAbove)} or more</div>

      <header>
        <div className="wrap bar">
          <Link className="brand" to="/">
            <img src="/telebook-logo.png" alt="" />
            {SHOP.name}
          </Link>
          <form className="search" onSubmit={onSearch} role="search">
            <input type="search" value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search for products" aria-label="Search for products" />
            <button>Search</button>
          </form>
          <nav>
            <Link to="/orders">My Orders</Link>
            <Link to="/cart" className="cart-link">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 4h2l2.4 11h10.2L20 7H6.2" />
                <circle cx="9" cy="19.5" r="1.3" />
                <circle cx="17" cy="19.5" r="1.3" />
              </svg>
              Cart <span className="count">{count}</span>
            </Link>
          </nav>
        </div>
        <div className="subnav">
          <div className="wrap">
            <Link to="/" className={pathname === "/" && !search ? "active" : ""}>All products</Link>
            {CATEGORIES.map((c) => (
              <Link key={c} to={categoryUrl(c)} className={current === c ? "active" : ""}>{c}</Link>
            ))}
            <Link to="/contact-us" className={pathname === "/contact-us" ? "active" : ""}>Contact</Link>
          </div>
        </div>
      </header>

      <main className="wrap">
        <Outlet />
      </main>

      <footer>
        <div className="wrap cols">
          <div>
            <h4>{SHOP.name}</h4>
            <p>Computer, audio and video accessories from {SHOP.legalName}.</p>
          </div>
          <div>
            <h4>Shop</h4>
            {CATEGORIES.map((c) => <Link key={c} to={categoryUrl(c)}>{c}</Link>)}
            <Link to="/orders">My Orders</Link>
          </div>
          <div>
            <h4>Policies</h4>
            <Link to="/shop/terms">Terms &amp; Conditions</Link>
            <Link to="/shop/privacy-policy">Privacy Policy</Link>
            <Link to="/cancellation-refund">Cancellation &amp; Refund</Link>
            <Link to="/shipping-policy">Shipping Policy</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <p>{SHOP.address}</p>
            <a href={`mailto:${SHOP.email}`}>{SHOP.email}</a>
            <Link to="/contact-us">Contact Us</Link>
            <Link to="/home">Telebook App</Link>
          </div>
        </div>
        <div className="wrap legal">
          <span>© {new Date().getFullYear()} {SHOP.legalName}. All rights reserved.</span>
          <span>Payments secured by Razorpay</span>
        </div>
      </footer>
    </div>
  );
}
