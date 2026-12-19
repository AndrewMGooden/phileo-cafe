# Phileo website

Website for Phileo: cake cups, flavored bread and mini banana bread, baked in weekly batches.
Designed and built by Andrew Gooden, BSc, MSc Candidate.

Live: https://andrewmgooden.github.io/phileo-cafe/

## How ordering works
- **Pre-orders open Monday and close Tuesday at 12pm (Jamaica time).** Outside that window the site shows when the next window opens, and checkout is locked. Customers' boxes are saved for when they come back.
- Customers don't choose a time. The site shows the pickup days for the batch (Thursday to Saturday), and Phileo sends the pickup location when the order is ready.
- Cake cups have a minimum of 3 (mix and match). The site enforces this.
- No payment online.

## Where orders go
**Right now:** "Send Order on WhatsApp" opens the customer's WhatsApp with the whole order written out, addressed to 876-201-8626. They press send and Phileo gets it.

**To also get every order by email** (phileo.orders@gmail.com), connect one of these free services:
- **Web3Forms (simplest):** go to https://web3forms.com, enter phileo.orders@gmail.com, click *Create Access Key*. The key arrives by email. Paste it into `CONFIG.web3formsKey` in `app.js`.
- **Formspree:** sign up at https://formspree.io with phileo.orders@gmail.com, create a form, and paste its link into `CONFIG.formspreeUrl`.

Once one is set, the button becomes "Place Order", orders are emailed, and WhatsApp stays as an option. If the email service is slow (over 15 seconds) or fails, the customer is offered WhatsApp instead and keeps their box.

(FormSubmit was tried first but its servers weren't responding, including its activation page, so it was removed.)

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
The site is hosted on GitHub Pages from the `main` branch. Any change pushed to `main` goes live in about a minute.
