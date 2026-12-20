# Phileo website

Website for Phileo: cake cups, flavored bread and mini banana bread, baked in weekly batches.
Designed and built by Andrew Gooden, BSc, MSc Candidate.

Live: **https://phileo.netlify.app** (the link to share)
Also at: https://andrewmgooden.github.io/phileo-cafe/ (GitHub Pages)

## How ordering works
- **Pre-orders open Monday and close Tuesday at 12pm (Jamaica time).** Outside that window the site shows when the next window opens, and checkout is locked. Customers' boxes are saved for when they come back.
- Customers don't choose a time. The site shows the pickup days for the batch (Thursday to Saturday), and Phileo sends the pickup location when the order is ready.
- Cake cups have a minimum of 3 (mix and match). The site enforces this.
- No payment online.

## Where orders go
Every order is **emailed to phileo.orders@gmail.com** through [Web3Forms](https://web3forms.com) (free: 250 orders a month). The form is called "Phileo Website Orders" in the Web3Forms dashboard (sign in at app.web3forms.com with phileo.orders@gmail.com). Its access key is `CONFIG.web3formsKey` in `app.js`; it's a public key, safe to be in the site code.

Customers can also send any order on WhatsApp (876-201-8626) with one tap. If the email service is slow (over 15 seconds) or fails, the customer is offered WhatsApp instead and keeps their box.

To use Formspree instead, clear `web3formsKey` and paste a Formspree form link into `CONFIG.formspreeUrl`. With both empty, orders go through WhatsApp only.

## Common edits (all at the top of `app.js`)
- **Menu, prices, descriptions:** the `PRODUCTS` list. Prices are in JMD.
- **Real photos:** put a photo in `assets/photos/` and add `image: "assets/photos/your-photo.jpg"` to that product.
- **Phone, WhatsApp, email:** `CONFIG`.
- **Pre-order window and pickup days:** `CONFIG.orderWindow` and `CONFIG.pickupDays`.
- **Allow orders any time** (they go into the next batch): set `CONFIG.enforceOrderWindow` to `false`.
- **Weekly schedule shown on the site:** the `WEEK` list.
- **Minimum quantities:** `CONFIG.minimums`.

## Testing the order window
Add `?now=` to the address to pretend it's a different time (Jamaica time), e.g.
`http://localhost:5178/?now=2026-12-21T10:00` (a Monday, pre-orders open).

## Preview locally
```
python -m http.server 5178
```
Then open http://localhost:5178

## Publishing
Any change pushed to the `main` branch goes live in about a minute on both:
- **Netlify** (https://phileo.netlify.app), the project "phileo" in the Netlify team "Testing", deploying from this repo
- **GitHub Pages** (https://andrewmgooden.github.io/phileo-cafe/)
