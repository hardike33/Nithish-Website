# SHOP — Sri Vishnu Departmental Store

A modern, frontend-only department store website built with HTML, CSS, and vanilla JavaScript. No frameworks or build tools required.

## 🚀 Core Features

- **Product Catalog**: Browse groceries, electronics, fashion, and more with search, category, price, and sort filters.
- **Cart & Wishlist**: Add to cart, quantity controls, and wishlist — all persisted in `localStorage`.
- **Dark Mode**: Light/dark theme toggle with preference saved in the browser.
- **Special Offers**: Timed deals with a live countdown.
- **Reviews Carousel**: Customer testimonials with smooth scrolling.
- **Auth UI**: Login/register modal (demo only — no backend).
- **SHOP Assistant**: Floating chatbot for common shopping questions.
- **Responsive Design**: Works on desktop and mobile with a collapsible navbar.

## 🏃 Quick Start

### 1. Open the project folder

```bash
cd Nithish-Website-main
```

### 2. Start a local server

**Option A — Python (recommended)**

```bash
python -m http.server 3000 --bind 127.0.0.1
```

**Option B — Node.js**

```bash
npx serve -l 3000
```

**Option C — VS Code / Cursor Live Server**

Install the **Live Server** extension → right-click `index.html` → **Open with Live Server**.

### 3. Open the site

Visit the URL below in your browser.

## 📊 Access URLs

| Service   | URL                                      |
|-----------|------------------------------------------|
| Website   | http://127.0.0.1:3000                    |
| Website   | http://localhost:3000 *(Node / Live Server)* |

Stop the server with `Ctrl + C` in the terminal.

> You can also open `index.html` directly via **File → Open**, but a local server is preferred so paths and browser APIs behave consistently.

## 📁 Project Structure

```
Nithish-Website-main/
├── index.html   # Page markup and sections
├── style.css    # Layout, themes, and responsive styles
├── script.js    # Products, cart, filters, chatbot, and UI logic
└── README.md
```

## 🛠️ Tech Stack

- HTML5
- CSS3 (custom properties, animations, responsive layout)
- Vanilla JavaScript
- Font Awesome & Google Fonts (CDN)

## ✏️ Customizing

| What              | Where                          |
|-------------------|--------------------------------|
| Products / reviews | `products` / `reviews` in `script.js` |
| Chatbot replies   | `chatResponses` in `script.js` |
| Colors & layout   | CSS variables in `style.css`   |
| Page sections     | `index.html`                   |

## 📝 Notes

- Cart key: `shopCart`
- Wishlist key: `shopWishlist`
- Dark mode key: `shopDark`
- Checkout, auth, and contact forms are UI demos — no backend, database, or API is included.
