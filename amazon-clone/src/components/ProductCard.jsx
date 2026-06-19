import React, { useState } from "react";
import Stars from "./Stars";
import { fmt, calcDiscount } from "../utils/helpers";
import "../styles/ProductCard.css";

/**
 * Individual product card shown in the product grid.
 */
export default function ProductCard({ p, onAddToCart, onView, wishlist, toggleWishlist }) {
  const [added, setAdded] = useState(false);
  const discount = calcDiscount(p.price, p.old);

  const handleAdd = (e) => {
    e.stopPropagation();
    onAddToCart(p);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="product-card" onClick={() => onView(p)}>
      {/* Product image (emoji placeholder) */}
      <div className="product-img">{p.emoji}</div>

      <div className="product-info">
        {/* Badge */}
        {p.badge && (
          <span className={`product-badge${p.prime ? " prime" : ""}`}>
            {p.badge}
          </span>
        )}

        {/* Title */}
        <div className="product-title">{p.title}</div>

        {/* Stars & reviews */}
        <Stars rating={p.rating} />
        <div className="reviews">{p.reviews.toLocaleString()} ratings</div>

        {/* Pricing */}
        <div className="price-block">
          <div className="price-main">
            <sup>₹</sup>
            {p.price.toLocaleString("en-IN")}
          </div>
          {discount > 0 && (
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              <span className="price-old">{fmt(p.old)}</span>
              <span className="price-off">({discount}% off)</span>
            </div>
          )}
        </div>

        {/* Delivery */}
        {p.prime && (
          <div className="delivery">
            🚀 FREE delivery by <strong>Tomorrow</strong>
          </div>
        )}

        {/* Actions */}
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button
            className={`add-to-cart${added ? " added" : ""}`}
            onClick={handleAdd}
          >
            {added ? "✓ Added!" : "Add to Cart"}
          </button>
          <button
            className={`wishlist-btn${wishlist.has(p.id) ? " active" : ""}`}
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(p.id);
            }}
            aria-label="Toggle wishlist"
          >
            {wishlist.has(p.id) ? "❤️" : "🤍"}
          </button>
        </div>
      </div>
    </div>
  );
}
