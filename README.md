# Phileo Café website

A single-page site for an online bakery: customers order online, Phileo delivers, and customers pay on delivery. Customers don't pick a delivery time; the business confirms the delivery day by text or email. No build step: just HTML, CSS and JavaScript.

## Files
- `index.html`: page structure and text (story, how-it-works, etc.)
- `styles.css`: all styling (colours are at the top under `:root`)
- `app.js`: **menu, prices, delivery area, contact details and order settings** (see `CONFIG` and `PRODUCTS` at the top)
- `assets/`: logo files (cut out from the original logo), favicon

## Common edits (all in `app.js`)
- **Prices / menu items:** edit the `PRODUCTS` list. Each item has a name, price, description, category (`cookies`, `bread`, `boxes`) and an optional `badge`.
- **Real photos:** drop a photo in `assets/photos/` and add `image: "assets/photos/your-photo.jpg"` to that product.
- **Phone, email, socials, delivery area:** `CONFIG` at the top.

## Receiving orders by email
Right now the site runs in **demo mode**: customers see a confirmation, but no order is sent anywhere.

To get orders emailed to the café:
1. Make a free account at https://formspree.io and create a form.
2. Copy its endpoint (looks like `https://formspree.io/f/abcdwxyz`).
3. Paste it into `CONFIG.orderEndpoint` in `app.js`.

Each order then arrives by email with the order number, customer details, delivery address, items and total.

## Preview locally
```
python -m http.server 5178
```
Then open http://localhost:5178

## Going live
Upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages) and point the domain at it.
