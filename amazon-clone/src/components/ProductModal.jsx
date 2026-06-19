import React from "react";
import Stars from "./Stars";
import RatingBar from "./RatingBar";
import { fmt, calcDiscount } from "../utils/helpers";
import "../styles/Modal.css";

const RATING_BREAKDOWN = [
  { label: 5, pct: 62 },
  { label: 4, pct: 22 },
  { label: 3, pct: 9 },
  { label: 2, pct: 4 },
  { label: 1, pct: 3 },
];

/**
 * Full product detail modal, opened when clicking a product card.
 */
export default function ProductModal({ p, onClose, onAddToCart, wishlist, toggleWishlist }) {
  const discount = calcDiscount(p.price, p.old);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <span style={{ fontWeight: "bold", fontSize: 16 }}>Product Details</span>
          <button className="modal-close" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          <div className="modal-img">{p.emoji}</div>

          <div className="modal-details">
            {p.badge && (
              <span className={`product-badge${p.prime ? " prime" : ""}`}>
                {p.badge}
              </span>
            )}

            <div className="modal-title">{p.title}</div>
            <Stars rating={p.rating} />
            <div className="reviews">{p.reviews.toLocaleString()} ratings</div>

            {/* Rating breakdown */}
            <div style={{ margin: "8px 0" }}>
              {RATING_BREAKDOWN.map((r) => (
                <RatingBar key={r.label} label={r.label} pct={r.pct} />
              ))}
            </div>

            {/* Price */}
            <div className="modal-price">
              <sup style={{ fontSize: 16 }}>₹</sup>
              {p.price.toLocaleString("en-IN")}
              {discount > 0 && (
                <span className="price-off" style={{ fontSize: 14, marginLeft: 10 }}>
                  ({discount}% off)
                </span>
              )}
            </div>
            {p.old > p.price && (
              <div className="price-old" style={{ marginBottom: 8 }}>
                M.R.P.: {fmt(p.old)}
              </div>
            )}

            {/* Prime delivery */}
            {p.prime && (
              <div className="delivery" style={{ marginBottom: 12 }}>
                🚀 FREE delivery by <strong>Tomorrow</strong>. Order within 3 hrs.
              </div>
            )}

            <div className="modal-desc">{p.desc}</div>

            <button
              className="modal-add-btn"
              onClick={() => {
                onAddToCart(p);
                onClose();
              }}
            >
              🛒 Add to Cart
            </button>

            <button
              className="buy-now-btn"
              onClick={() => {
                onAddToCart(p);
                onClose();
              }}
            >
              Buy Now
            </button>

            <button
              className="wishlist-btn"
              style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 6, fontSize: 14 }}
              onClick={() => toggleWishlist(p.id)}
            >
              {wishlist.has(p.id) ? "❤️ Remove from Wishlist" : "🤍 Add to Wishlist"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
