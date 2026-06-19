# Amazon Clone — React App

A fully interactive Amazon.in clone built with React, split into clean component and style files.

## 📁 Folder Structure

```
amazon-clone/
├── public/
│   └── index.html          # HTML shell
├── src/
│   ├── index.js            # React entry point
│   ├── App.jsx             # Root component (all global state)
│   │
│   ├── components/         # React components (one per file)
│   │   ├── Navbar.jsx      # Top sticky navbar
│   │   ├── SubNav.jsx      # Secondary department nav
│   │   ├── ProductCard.jsx # Product grid card
│   │   ├── ProductModal.jsx# Full product detail modal
│   │   ├── CartSidebar.jsx # Slide-in cart panel
│   │   ├── Footer.jsx      # Site footer
│   │   ├── Stars.jsx       # Star rating display
│   │   ├── RatingBar.jsx   # Horizontal rating bar
│   │   └── Toast.jsx       # Notification toast
│   │
│   ├── data/
│   │   └── products.js     # All products & categories data
│   │
│   ├── utils/
│   │   └── helpers.js      # fmt(), calcDiscount()
│   │
│   └── styles/             # CSS files (one per component/section)
│       ├── global.css      # Reset, shared utilities, toast, scroll-top
│       ├── Navbar.css      # Navbar + SubNav
│       ├── ProductCard.css # Product grid, filter bar, product cards
│       ├── Cart.css        # Cart sidebar & overlay
│       ├── Modal.css       # Product detail modal
│       └── Home.css        # Hero, deals bar, categories, footer
│
└── package.json
```

## ✨ Features

- **Navbar** — sticky, with category-filtered search, cart counter
- **SubNav** — department quick-links
- **Hero banner** — shown only on homepage
- **Category grid** — click any tile to filter products
- **Product grid** — 20 products across 7 categories
- **Filters + Sort** — by category, price, rating, reviews
- **Live search** — across product titles and descriptions
- **Product Modal** — full detail view with rating breakdown
- **Cart Sidebar** — slide-in, qty controls, remove, subtotal
- **Wishlist** — toggle ❤️ / 🤍 on any card or modal
- **Toast notifications** — for cart and wishlist actions
- **Scroll-to-top** button
- **Responsive** — mobile-friendly layout

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server (opens at http://localhost:3000)
npm start

# 3. Build for production
npm run build
```

## 🌐 Deploy

### Vercel (recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Then drag-and-drop the /build folder at netlify.com/drop
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
# Add to package.json scripts: "predeploy": "npm run build", "deploy": "gh-pages -d build"
npm run deploy
```
