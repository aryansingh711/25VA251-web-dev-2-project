import React from "react";
import { fmt } from "../utils/helpers";
import "../styles/Cart.css";

/**
 * Slide-in cart panel with item list, quantity controls, and checkout.
 */
export default function CartSidebar({ cart, onClose, updateQty, removeFromCart }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div className="cart-sidebar" role="dialog" aria-label="Shopping cart">
        {/* Header */}
        <div className="cart-header">
          <h2>🛒 Shopping Cart ({totalItems} items)</h2>
          <button className="cart-close" onClick={onClose} aria-label="Close cart">
            ✕
          </button>
        </div>

        {/* Items */}
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="icon">🛒</div>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="cart-item-img">{item.emoji}</div>
                <div className="cart-item-info">
                  <div className="cart-item-title">{item.title}</div>
                  <div className="cart-item-price">{fmt(item.price)}</div>
                  <div className="qty-controls">
                    <button
                      className="qty-btn"
                      onClick={() => updateQty(item.id, item.qty - 1)}
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="qty-value">{item.qty}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQty(item.id, item.qty + 1)}
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / checkout */}
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              Subtotal ({totalItems} items): <span>{fmt(total)}</span>
            </div>
            <button
              className="checkout-btn"
              onClick={() => alert("🎉 Proceeding to checkout! (Demo)")}
            >
              Proceed to Checkout
            </button>
            <button className="continue-btn" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
