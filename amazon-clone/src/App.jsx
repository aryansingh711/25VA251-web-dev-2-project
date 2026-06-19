import React, { useState } from "react";
import Navbar from "./components/Navbar";
import SubNav from "./components/SubNav";
import ProductCard from "./components/ProductCard";
import ProductModal from "./components/ProductModal";
import CartSidebar from "./components/CartSidebar";
import Footer from "./components/Footer";
import Toast from "./components/Toast";
import { CATEGORIES, PRODUCTS } from "./data/products";
import "./styles/global.css";
import "./styles/Home.css";
import "./styles/ProductCard.css";

/**
 * Root application component.
 * Manages all global state: cart, wishlist, search, filters, modals.
 */
export default function App() {
  // ── State ──────────────────────────────────────────────────────────
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState(new Set());
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState(null);

  // ── Cart helpers ───────────────────────────────────────────────────
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    setToast(`"${product.title.slice(0, 40)}…" added to cart`);
  };

  const updateQty = (id, qty) => {
    if (qty < 1) { removeFromCart(id); return; }
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  const removeFromCart = (id) =>
    setCart((prev) => prev.filter((i) => i.id !== id));

  // ── Wishlist helpers ───────────────────────────────────────────────
  const toggleWishlist = (id) => {
    setWishlist((prev) => {
      const s = new Set(prev);
      if (s.has(id)) {
        s.delete(id);
        setToast("Removed from wishlist");
      } else {
        s.add(id);
        setToast("Added to wishlist ❤️");
      }
      return s;
    });
  };

  // ── Search ─────────────────────────────────────────────────────────
  const onSearch = (q) => {
    setSearchQuery(q.trim());
    setActiveCategory("all");
  };

  // ── Filter & sort products ─────────────────────────────────────────
  let filtered = PRODUCTS;

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.cat.includes(q)
    );
  } else if (activeCategory !== "all") {
    filtered = filtered.filter((p) => p.cat === activeCategory);
  }

  if (sortBy === "price-asc")  filtered = [...filtered].sort((a, b) => a.price - b.price);
  if (sortBy === "price-desc") filtered = [...filtered].sort((a, b) => b.price - a.price);
  if (sortBy === "rating")     filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  if (sortBy === "reviews")    filtered = [...filtered].sort((a, b) => b.reviews - a.reviews);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const isHome = !searchQuery && activeCategory === "all";

  // ── Render ─────────────────────────────────────────────────────────
  return (
    <div>
      {/* Top navigation */}
      <Navbar
        cartCount={cartCount}
        onCartOpen={() => setCartOpen(true)}
        search={search}
        setSearch={setSearch}
        onSearch={onSearch}
      />
      <SubNav
        setActiveCategory={setActiveCategory}
        setSearch={setSearch}
        setSearchQuery={setSearchQuery}
      />

      {/* Hero banner — only on homepage */}
      {isHome && (
        <div className="hero">
          <h1>🛍️ Big Summer Sale</h1>
          <p>Up to 80% off on Electronics, Fashion, Home & more</p>
          <button
            className="hero-btn"
            onClick={() => window.scrollTo({ top: 400, behavior: "smooth" })}
          >
            Shop Now
          </button>
        </div>
      )}

      {/* Scrolling deals bar */}
      <div className="deals-bar">
        🔥 <strong>Today's Deals:</strong> Up to 60% off Sony headphones &nbsp;|&nbsp;
        📱 Samsung Galaxy sale — ends midnight &nbsp;|&nbsp;
        📦 FREE delivery on orders above ₹499
      </div>

      {/* Main content */}
      <div className="main">
        {/* Homepage: promo strip + category grid */}
        {isHome && (
          <>
            <div className="promo-banner">
              <div>
                <h3>⚡ Lightning Deals</h3>
                <p>Hurry — limited time offers, selling fast!</p>
              </div>
              <button className="hero-btn" style={{ fontSize: 14 }}>
                See All Deals
              </button>
            </div>

            <div className="section-title">Shop by Category</div>
            <div className="category-grid">
              {CATEGORIES.filter((c) => c.id !== "all").map((c) => (
                <div
                  key={c.id}
                  className="category-card"
                  onClick={() => setActiveCategory(c.id)}
                >
                  <div className="icon">{c.icon}</div>
                  <h3>{c.label}</h3>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Search results header */}
        {searchQuery && (
          <div className="search-results-header">
            {filtered.length > 0 ? (
              <>
                Showing <span>{filtered.length}</span> results for "
                <span>{searchQuery}</span>"
              </>
            ) : (
              <>
                No results for "<span>{searchQuery}</span>" — try a different
                term.
              </>
            )}
          </div>
        )}

        {/* Section heading */}
        <div className="section-title">
          {searchQuery
            ? "Search Results"
            : activeCategory === "all"
            ? "Featured Products"
            : CATEGORIES.find((c) => c.id === activeCategory)?.label}
        </div>

        {/* Filter buttons + sort dropdown */}
        <div className="filters">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              className={`filter-btn${
                activeCategory === c.id && !searchQuery ? " active" : ""
              }`}
              onClick={() => {
                setActiveCategory(c.id);
                setSearchQuery("");
                setSearch("");
              }}
            >
              {c.icon} {c.label}
            </button>
          ))}
          <select
            className="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Avg. Customer Review</option>
            <option value="reviews">Most Reviews</option>
          </select>
        </div>

        {/* Product grid */}
        <div className="product-grid">
          {filtered.map((p) => (
            <ProductCard
              key={p.id}
              p={p}
              onAddToCart={addToCart}
              onView={setSelectedProduct}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
            />
          ))}
        </div>
      </div>

      {/* Footer */}
      <Footer />

      {/* Cart sidebar */}
      {cartOpen && (
        <CartSidebar
          cart={cart}
          onClose={() => setCartOpen(false)}
          updateQty={updateQty}
          removeFromCart={removeFromCart}
        />
      )}

      {/* Product detail modal */}
      {selectedProduct && (
        <ProductModal
          p={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
        />
      )}

      {/* Toast notification */}
      {toast && <Toast msg={toast} onDone={() => setToast(null)} />}

      {/* Scroll to top */}
      <button
        className="scroll-top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
      >
        ↑
      </button>
    </div>
  );
}
