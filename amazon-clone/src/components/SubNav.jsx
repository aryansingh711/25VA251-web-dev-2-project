import React from "react";
import { CATEGORIES } from "../data/products";
import "../styles/Navbar.css";

const NAV_ITEMS = [
  "Today's Deals",
  "Customer Service",
  "Registry",
  "Gift Cards",
  "Sell",
  "Prime",
  "Mobiles",
  "Fashion",
  "Electronics",
  "Home",
  "Books",
  "Sports",
];

/**
 * Secondary navigation bar with department quick-links.
 */
export default function SubNav({ setActiveCategory, setSearch, setSearchQuery }) {
  const handleClick = (item) => {
    setSearch("");
    setSearchQuery("");
    const match = CATEGORIES.find((c) =>
      c.label.toLowerCase().includes(item.toLowerCase())
    );
    if (match) setActiveCategory(match.id);
  };

  return (
    <div className="subnav">
      <div className="subnav-item" style={{ display: "flex", alignItems: "center", gap: 4 }}>
        <i className="fas fa-bars" /> All
      </div>
      {NAV_ITEMS.map((item) => (
        <div key={item} className="subnav-item" onClick={() => handleClick(item)}>
          {item}
        </div>
      ))}
    </div>
  );
}
