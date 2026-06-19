import React, { useRef } from "react";
import { CATEGORIES } from "../data/products";
import "../styles/Navbar.css";

/**
 * Top sticky navigation bar with logo, location, search, and cart.
 */
export default function Navbar({
  cartCount,
  onCartOpen,
  search,
  setSearch,
  onSearch,
}) {
  const inputRef = useRef();

  const handleKey = (e) => {
    if (e.key === "Enter") onSearch(search);
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div
        className="navbar-logo"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        amazon<span>.in</span>
      </div>

      {/* Delivery location */}
      <div className="navbar-deliver">
        <span>Deliver to</span>
        <strong>📍 India</strong>
      </div>

      {/* Search bar */}
      <div className="navbar-search">
        <select aria-label="Search category">
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
        <input
          ref={inputRef}
          type="text"
          placeholder="Search Amazon.in"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={handleKey}
          aria-label="Search products"
        />
        <button onClick={() => onSearch(search)} aria-label="Search">
          <i className="fas fa-search" />
        </button>
      </div>

      {/* Right links */}
      <div className="navbar-links">
        <div className="nav-link">
          <span>Hello, sign in</span>
          <strong>Account &amp; Lists ▾</strong>
        </div>
        <div className="nav-link">
          <span>Returns</span>
          <strong>&amp; Orders</strong>
        </div>
        <div className="cart-btn" onClick={onCartOpen} role="button" aria-label="Open cart">
          <i className="fas fa-shopping-cart" style={{ fontSize: 26 }} />
          <span className="cart-count">{cartCount}</span>
          <strong style={{ marginLeft: 8 }}>Cart</strong>
        </div>
      </div>
    </nav>
  );
}
