/* =========================================================
   PHILEO CAFÉ — site logic
   ---------------------------------------------------------
   EDIT HERE: everything the café will want to change lives
   in CONFIG and PRODUCTS below. No other code needs touching.
   ========================================================= */

const CONFIG = {
  // Business details (shown across the site)
  phone: "(000) 000-0000",
  email: "hello@phileocafe.com",
  address: "123 Main Street<br>Your Town, ST 00000",
  instagram: "#",
  facebook: "#",
  announcement: "Baked fresh to order · Order by 6pm for next-day pickup · Pay at pickup",
  currency: "USD",

  // Opening hours. 0 = Sunday … 6 = Saturday. null = closed.
  hours: {
    1: null,                 // Monday
    2: ["08:00", "17:00"],   // Tuesday
    3: ["08:00", "17:00"],
    4: ["08:00", "17:00"],
    5: ["08:00", "18:00"],
    6: ["09:00", "15:00"],   // Saturday
    0: null,                 // Sunday
  },
  pickupSlotMinutes: 30,
  // How far ahead orders must be placed. Orders placed before the cut-off
  // can be picked up the next open day; after it, the day after that.
  orderCutoffHour: 18,
  maxDaysAhead: 30,

  // WHERE ORDERS GO -------------------------------------------------------
  // Create a free form at https://formspree.io (or similar), then paste
  // its endpoint here, e.g. "https://formspree.io/f/abcdwxyz".
  // Every order will then be emailed to the café.
  // While this is empty the site runs in demo mode: the customer sees a
  // confirmation, but the order is only saved in their own browser.
  orderEndpoint: "",
};

// illus = which drawing to use (see ILLUSTRATIONS below)
// tint  = background colour of the card
// image = optional photo path, e.g. "assets/photos/choc-chip.jpg" (replaces the drawing)
const PRODUCTS = [
  { id: "classic-cc",   cat: "cookies", name: "Classic Chocolate Chip", price: 3.5,  unit: "each",
    desc: "Crisp edges, a soft gooey centre and pools of dark chocolate. The one that started it all.",
    illus: "cookie-choc", tint: "#FBEDEF", badge: "Bestseller" },
  { id: "brown-butter", cat: "cookies", name: "Brown Butter Sea Salt",  price: 4,    unit: "each",
    desc: "Nutty browned butter, caramel notes and a whisper of flaky sea salt on top.",
    illus: "cookie-brownbutter", tint: "#F6EADF" },
  { id: "double-choc",  cat: "cookies", name: "Double Chocolate",       price: 4,    unit: "each",
    desc: "Rich cocoa dough loaded with milk and white chocolate chunks. For the true chocolate lover.",
    illus: "cookie-double", tint: "#F3E6E2" },
  { id: "oat-cinnamon", cat: "cookies", name: "Oatmeal Cinnamon",       price: 3.5,  unit: "each",
    desc: "Chewy oats, warm cinnamon and plump raisins. Like a hug in cookie form.",
    illus: "cookie-oat", tint: "#F7EFE6" },

  { id: "bb-classic",   cat: "bread",   name: "Classic Banana Bread",   price: 14,   unit: "loaf",
    desc: "Our signature loaf. Ripe bananas, brown sugar and a tender, golden crumb.",
    illus: "loaf-classic", tint: "#FBF1E3", badge: "Signature" },
  { id: "bb-choc",      cat: "bread",   name: "Chocolate Chip Banana Bread", price: 16, unit: "loaf",
    desc: "The classic loaf, generously studded with dark chocolate chips.",
    illus: "loaf-choc", tint: "#F8EAE6" },
  { id: "bb-walnut",    cat: "bread",   name: "Walnut Banana Bread",    price: 16,   unit: "loaf",
    desc: "Toasted walnuts folded through for a lovely crunch in every slice.",
    illus: "loaf-walnut", tint: "#F4ECE2" },
  { id: "bb-slice",     cat: "bread",   name: "Banana Bread Slice",     price: 4,    unit: "slice",
    desc: "A thick-cut slice of our classic loaf. Perfect with your morning coffee.",
    illus: "slice", tint: "#FBF3E8" },

  { id: "box-6",        cat: "boxes",   name: "Half-Dozen Cookie Box",  price: 19,   unit: "box of 6",
    desc: "Six cookies of the baker's choice, tied with a ribbon. A sweet little thank-you.",
    illus: "box", tint: "#FBE8EC" },
  { id: "box-12",       cat: "boxes",   name: "Dozen Cookie Box",       price: 36,   unit: "box of 12",
    desc: "Twelve assorted cookies, beautifully boxed for sharing (or not).",
    illus: "box", tint: "#F9E4E9", badge: "Great gift" },
  { id: "box-sampler",  cat: "boxes",   name: "The Phileo Sampler",     price: 30,   unit: "gift box",
    desc: "A classic banana bread loaf with four signature cookies. Our love, in a box.",
    illus: "box-sampler", tint: "#F6E6DE" },
];

/* =========================================================
   Illustrations (hand-built SVG, no images needed)
   ========================================================= */
function rng(seed) {
  let s = seed;
  return () => ((s = Math.imul(48271, s) % 2147483647) & 2147483647) / 2147483647;
}
function blob(cx, cy, r, wobble, points, rand) {
  const pts = [];
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2;
    const rr = r * (1 + (rand() - 0.5) * wobble);
    pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]);
  }
  let d = "";
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length], p1 = pts[i], p2 = pts[(i + 1) % pts.length], p3 = pts[(i + 2) % pts.length];
    if (i === 0) d += `M${p1[0].toFixed(1)},${p1[1].toFixed(1)}`;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + "Z";
}
let gid = 0;
function cookieSVG({ base, edge, light, chips = [], seed = 7, salt = false, oats = false }) {
  const r = rng(seed), id = `c${gid++}`;
  const outline = blob(100, 100, 84, 0.09, 14, r);
  let bits = "";
  // cracks
  for (let i = 0; i < 6; i++) {
    const a = r() * Math.PI * 2, d = 20 + r() * 45, l = 10 + r() * 16;
    const x = 100 + Math.cos(a) * d, y = 100 + Math.sin(a) * d;
    bits += `<path d="M${x},${y} q${(r() - .5) * 14},${(r() - .5) * 14} ${Math.cos(a + 1.4) * l},${Math.sin(a + 1.4) * l}" stroke="${light}" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".55"/>`;
  }
  if (oats) {
    for (let i = 0; i < 14; i++) {
      const a = r() * Math.PI * 2, d = r() * 62;
      bits += `<ellipse cx="${100 + Math.cos(a) * d}" cy="${100 + Math.sin(a) * d}" rx="${6 + r() * 3}" ry="${3 + r() * 1.5}" transform="rotate(${r() * 180} ${100 + Math.cos(a) * d} ${100 + Math.sin(a) * d})" fill="#E9D2AE" opacity=".9"/>`;
    }
  }
  chips.forEach(({ color, count, size, hi }) => {
    for (let i = 0; i < count; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 64;
      const cx = 100 + Math.cos(a) * d, cy = 100 + Math.sin(a) * d, s = size * (0.75 + r() * 0.5);
      bits += `<path d="${blob(cx, cy, s, 0.45, 6, r)}" fill="${color}"/>`;
      if (hi) bits += `<ellipse cx="${cx - s * .3}" cy="${cy - s * .35}" rx="${s * .35}" ry="${s * .18}" fill="${hi}" opacity=".7"/>`;
    }
  });
  if (salt) {
    for (let i = 0; i < 16; i++) {
      const a = r() * Math.PI * 2, d = r() * 60, x = 100 + Math.cos(a) * d, y = 100 + Math.sin(a) * d;
      bits += `<rect x="${x}" y="${y}" width="${3 + r() * 3}" height="${3 + r() * 2.5}" rx=".8" fill="#fff" opacity=".95" transform="rotate(${r() * 90} ${x} ${y})"/>`;
    }
  }
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="${id}" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="${light}"/><stop offset=".55" stop-color="${base}"/><stop offset="1" stop-color="${edge}"/></radialGradient></defs>
    <path d="${outline}" fill="${edge}" transform="translate(0 5)" opacity=".55"/>
    <path d="${outline}" fill="url(#${id})"/>
    ${bits}
  </svg>`;
}
function loafSVG({ chips = false, walnuts = false, seed = 3 }) {
  const r = rng(seed), id = `l${gid++}`;
  let bits = "";
  if (chips) for (let i = 0; i < 16; i++) bits += `<path d="${blob(40 + r() * 140, 100 + r() * 50, 4 + r() * 2, .5, 6, r)}" fill="#3B2418"/>`;
  if (walnuts) for (let i = 0; i < 9; i++) bits += `<path d="${blob(42 + r() * 136, 70 + r() * 12, 6 + r() * 3, .5, 7, r)}" fill="#A47148" stroke="#7A4F2E" stroke-width="1"/>`;
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A5530"/><stop offset="1" stop-color="#5E3920"/></linearGradient>
      <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B57A45"/><stop offset=".6" stop-color="#8E5A31"/><stop offset="1" stop-color="#6E4326"/></linearGradient>
    </defs>
    <ellipse cx="110" cy="165" rx="92" ry="9" fill="#2B2220" opacity=".12"/>
    <path d="M22 86 Q20 160 34 160 L186 160 Q200 160 198 86 Z" fill="url(#${id}a)"/>
    <path d="M18 92 C16 52 58 40 110 40 C162 40 204 52 202 92 C202 100 196 104 186 102 L34 102 C24 104 18 100 18 92Z" fill="url(#${id}b)"/>
    <path d="M44 72 C74 56 146 56 176 72" stroke="#E3B07A" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
    <path d="M50 74 C78 62 142 62 170 74" stroke="#5A3520" stroke-width="2" fill="none" stroke-linecap="round" opacity=".35"/>
    <g transform="translate(110 54) rotate(-8)">
      <path d="M-52 0 C-40 -14 40 -14 52 0 C40 8 -40 8 -52 0Z" fill="#F3D98B"/>
      <path d="M-46 0 C-34 -9 34 -9 46 0" stroke="#D9B45C" stroke-width="1.6" fill="none"/>
    </g>
    ${bits}
    <path d="M34 108 L186 108" stroke="#fff" stroke-width="1.2" opacity=".08"/>
  </svg>`;
}
function sliceSVG() {
  const r = rng(11);
  let crumb = "";
  for (let i = 0; i < 26; i++) crumb += `<circle cx="${52 + r() * 96}" cy="${64 + r() * 86}" r="${1 + r() * 2.2}" fill="#C9935A" opacity=".5"/>`;
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="182" rx="70" ry="8" fill="#2B2220" opacity=".12"/>
    <path d="M40 60 C40 28 160 28 160 60 L156 172 L44 172 Z" fill="#7A4826"/>
    <path d="M50 64 C50 40 150 40 150 64 L147 164 L53 164 Z" fill="#F0C98C"/>
    ${crumb}
    <path d="M56 70 C70 58 130 58 144 70" stroke="#fff" stroke-width="3" opacity=".25" fill="none" stroke-linecap="round"/>
  </svg>`;
}
function boxSVG({ sampler = false }) {
  const c = (x, y, s, base, chip) => {
    const r = rng(Math.round(x * y));
    let ch = "";
    for (let i = 0; i < 5; i++) ch += `<circle cx="${x + (r() - .5) * s}" cy="${y + (r() - .5) * s * .5}" r="${s * .09}" fill="${chip}"/>`;
    return `<ellipse cx="${x}" cy="${y}" rx="${s * .5}" ry="${s * .32}" fill="${base}"/>${ch}`;
  };
  const contents = sampler
    ? `<rect x="58" y="62" width="84" height="30" rx="12" fill="#9A6438"/><path d="M62 70 C80 60 120 60 138 70" stroke="#E3B07A" stroke-width="3" fill="none"/>${c(160, 80, 34, "#C98F55", "#3B2418")}${c(40, 80, 34, "#B8834F", "#fff")}`
    : `${c(52, 80, 38, "#C98F55", "#3B2418")}${c(100, 74, 40, "#5E3A27", "#F4E7D6")}${c(148, 80, 38, "#D2A16A", "#3B2418")}`;
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="180" rx="84" ry="9" fill="#2B2220" opacity=".12"/>
    <path d="M20 58 L36 30 L164 30 L180 58Z" fill="#F7E5E9"/>
    ${contents}
    <path d="M20 86 L180 86 L172 172 L28 172Z" fill="#FFFDFB"/>
    <path d="M20 86 L180 86 L178 100 L22 100Z" fill="#F2C9D2" opacity=".6"/>
    <rect x="92" y="86" width="16" height="86" fill="#DC9AAA"/>
    <path d="M100 98 C84 82 70 92 82 102 C88 107 96 104 100 98 C104 104 112 107 118 102 C130 92 116 82 100 98Z" fill="#C97F92"/>
    <circle cx="100" cy="134" r="18" fill="#2B2220"/>
    <text x="100" y="142" text-anchor="middle" font-family="Pinyon Script, cursive" font-size="24" fill="#FBF6F1">P</text>
  </svg>`;
}
const ILLUSTRATIONS = {
  "cookie-choc": () => cookieSVG({ base: "#C98F55", edge: "#9A6236", light: "#E6B57E", seed: 21, chips: [{ color: "#3B2418", count: 11, size: 7, hi: "#6E4A35" }] }),
  "cookie-brownbutter": () => cookieSVG({ base: "#B8834F", edge: "#8C5A30", light: "#D9A56E", seed: 44, salt: true, chips: [{ color: "#4A2C1C", count: 6, size: 6 }] }),
  "cookie-double": () => cookieSVG({ base: "#5E3A27", edge: "#3D2418", light: "#7E513A", seed: 9, chips: [{ color: "#F4E7D6", count: 7, size: 6.5 }, { color: "#2A160D", count: 6, size: 6.5, hi: "#5A3A2A" }] }),
  "cookie-oat": () => cookieSVG({ base: "#C99A63", edge: "#97693C", light: "#E2BC8C", seed: 77, oats: true, chips: [{ color: "#5B2E2A", count: 7, size: 5 }] }),
  "loaf-classic": () => loafSVG({ seed: 5 }),
  "loaf-choc": () => loafSVG({ chips: true, seed: 8 }),
  "loaf-walnut": () => loafSVG({ walnuts: true, seed: 13 }),
  slice: () => sliceSVG(),
  box: () => boxSVG({}),
  "box-sampler": () => boxSVG({ sampler: true }),
};
const illus = (key) => (ILLUSTRATIONS[key] || ILLUSTRATIONS["cookie-choc"])();

/* =========================================================
   Helpers
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: CONFIG.currency }).format(n);
const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ICON_PLUS = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>`;
const ICON_MINUS = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10"/></svg>`;
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/* =========================================================
   Business info binding
   ========================================================= */
function bindInfo() {
  $$("[data-bind]").forEach((el) => {
    const v = CONFIG[el.dataset.bind];
    if (v != null) el.innerHTML = v;
  });
  $$("[data-bind-href]").forEach((el) => {
    const k = el.dataset.bindHref;
    if (k === "tel") el.href = "tel:" + CONFIG.phone.replace(/[^\d+]/g, "");
    else if (k === "mailto") el.href = "mailto:" + CONFIG.email;
    else if (CONFIG[k]) el.href = CONFIG[k];
  });
  $("#year").textContent = new Date().getFullYear();

  const fmt = (t) => {
    const [h, m] = t.split(":").map(Number);
    const ampm = h >= 12 ? "pm" : "am";
    return `${((h + 11) % 12) + 1}${m ? ":" + String(m).padStart(2, "0") : ""}${ampm}`;
  };
  const today = new Date().getDay();
  $("#hoursTable").innerHTML = [1, 2, 3, 4, 5, 6, 0].map((d) => {
    const h = CONFIG.hours[d];
    return `<tr class="${d === today ? "today" : ""}"><td>${DAY_NAMES[d]}</td><td>${h ? `${fmt(h[0])} – ${fmt(h[1])}` : "Closed"}</td></tr>`;
  }).join("");

  $$("[data-illus]").forEach((el) => (el.innerHTML = illus(el.dataset.illus)));
}

/* =========================================================
   Menu
   ========================================================= */
const CAT_LABEL = { cookies: "Cookie", bread: "Banana Bread", boxes: "Gift Box" };
function renderMenu() {
  $("#productGrid").innerHTML = PRODUCTS.map((p) => `
    <article class="card reveal" data-cat="${p.cat}" style="--tint:${p.tint || "#FDF3F5"}">
      <div class="card-art">
        ${p.badge ? `<span class="badge">${esc(p.badge)}</span>` : ""}
        ${p.image ? `<img class="photo" src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />` : `<div>${illus(p.illus)}</div>`}
      </div>
      <div class="card-body">
        <p class="card-cat">${CAT_LABEL[p.cat]}</p>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="card-foot">
          <span class="price">${money(p.price)}<small>/ ${esc(p.unit)}</small></span>
          <button class="add-btn" data-add="${p.id}" aria-label="Add ${esc(p.name)} to your box">${ICON_PLUS}<span>Add</span></button>
        </div>
      </div>
    </article>`).join("");

  $$(".tab").forEach((tab) => tab.addEventListener("click", () => {
    $$(".tab").forEach((t) => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-selected", t === tab); });
    const f = tab.dataset.filter;
    $$(".card").forEach((c) => c.classList.toggle("hide", f !== "all" && c.dataset.cat !== f));
  }));

  $("#productGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (!btn) return;
    addToCart(btn.dataset.add, 1);
    btn.classList.add("added");
    btn.querySelector("span").textContent = "Added";
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { btn.classList.remove("added"); btn.querySelector("span").textContent = "Add"; }, 1400);
  });
}

/* =========================================================
   Cart
   ========================================================= */
const CART_KEY = "phileo-cart-v1";
let cart = {};
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch { cart = {}; }
for (const id of Object.keys(cart)) if (!byId[id]) delete cart[id];

const save = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {} };
const cartLines = () => Object.entries(cart).map(([id, qty]) => ({ ...byId[id], qty, total: byId[id].price * qty }));
const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const cartTotal = () => cartLines().reduce((a, l) => a + l.total, 0);

function addToCart(id, qty) {
  cart[id] = (cart[id] || 0) + qty;
  if (cart[id] <= 0) delete cart[id];
  save(); renderCart();
  const cb = $("#cartOpen");
  cb.classList.remove("bump"); void cb.offsetWidth; cb.classList.add("bump");
  if (qty > 0) toast(`${byId[id].name} added to your box`, "View box", openDrawer);
}
function setQty(id, qty) {
  if (qty <= 0) delete cart[id]; else cart[id] = Math.min(qty, 99);
  save(); renderCart();
}

function renderCart() {
  $("#cartCount").textContent = cartCount();
  const lines = cartLines();
  $("#cartFoot").hidden = !lines.length;
  if (!lines.length) {
    $("#cartItems").innerHTML = `
      <div class="empty">
        <img src="assets/phileo-lineart-espresso.png" alt="" />
        <h3>Your box is empty</h3>
        <p>Fill it with something sweet. It's baked fresh just for you.</p>
        <a href="#menu" class="btn btn-primary" data-close-drawer>Browse the Menu</a>
      </div>`;
    return;
  }
  $("#cartItems").innerHTML = lines.map((l) => `
    <div class="line-item">
      <div class="line-art" style="--tint:${l.tint}"><div>${illus(l.illus)}</div></div>
      <div class="line-info">
        <h4>${esc(l.name)}</h4>
        <p class="unit">${money(l.price)} / ${esc(l.unit)}</p>
        <div class="stepper">
          <button data-qty="${l.id}" data-d="-1" aria-label="Decrease ${esc(l.name)}">${ICON_MINUS}</button>
          <output>${l.qty}</output>
          <button data-qty="${l.id}" data-d="1" aria-label="Increase ${esc(l.name)}">${ICON_PLUS}</button>
        </div>
      </div>
      <div class="line-right">
        <span class="line-total">${money(l.total)}</span>
        <button class="remove" data-remove="${l.id}">Remove</button>
      </div>
    </div>`).join("");
  $("#cartSubtotal").textContent = money(cartTotal());
}

/* =========================================================
   Drawer / overlay / modal
   ========================================================= */
const overlay = $("#overlay"), drawer = $("#drawer"), modal = $("#checkout");
let lastFocus = null;

function showOverlay(on) {
  if (on) { overlay.hidden = false; requestAnimationFrame(() => overlay.classList.add("show")); }
  else { overlay.classList.remove("show"); setTimeout(() => { if (!overlay.classList.contains("show")) overlay.hidden = true; }, 350); }
}
function openDrawer() {
  lastFocus = document.activeElement;
  drawer.classList.add("open"); drawer.setAttribute("aria-hidden", "false");
  showOverlay(true); document.body.classList.add("locked");
  setTimeout(() => $("#cartClose").focus(), 50);
}
function closeDrawer() {
  drawer.classList.remove("open"); drawer.setAttribute("aria-hidden", "true");
  showOverlay(false); document.body.classList.remove("locked");
  lastFocus && lastFocus.focus && lastFocus.focus();
}
function openCheckout() {
  if (!cartCount()) return;
  closeDrawer();
  $("#checkoutForm").hidden = false; $("#confirmView").hidden = true;
  renderSummary(); setupPickup();
  modal.hidden = false; document.body.classList.add("locked");
  requestAnimationFrame(() => modal.classList.add("show"));
  setTimeout(() => $("#orderForm [name=name]").focus(), 120);
}
function closeCheckout() {
  modal.classList.remove("show"); document.body.classList.remove("locked");
  setTimeout(() => (modal.hidden = true), 350);
}

/* =========================================================
   Checkout
   ========================================================= */
function renderSummary() {
  $("#summaryItems").innerHTML = cartLines().map((l) =>
    `<li><span><b>${l.qty}×</b>${esc(l.name)}</span><span>${money(l.total)}</span></li>`).join("");
  $("#summaryTotal").textContent = money(cartTotal());
}

const pad = (n) => String(n).padStart(2, "0");
const isoDate = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parseISO = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };

function earliestPickup() {
  const now = new Date();
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (now.getHours() >= CONFIG.orderCutoffHour ? 2 : 1));
  for (let i = 0; i < 14 && !CONFIG.hours[d.getDay()]; i++) d.setDate(d.getDate() + 1);
  return d;
}
function setupPickup() {
  const date = $("#orderForm [name=date]");
  const min = earliestPickup(), max = new Date(); max.setDate(max.getDate() + CONFIG.maxDaysAhead);
  date.min = isoDate(min); date.max = isoDate(max);
  if (!date.value || date.value < date.min) date.value = date.min;
  fillTimes();
}
function fillTimes() {
  const date = $("#orderForm [name=date]").value, sel = $("#orderForm [name=time]");
  const prev = sel.value;
  const h = date ? CONFIG.hours[parseISO(date).getDay()] : null;
  if (!h) { sel.innerHTML = `<option value="">Closed this day</option>`; return; }
  const [sh, sm] = h[0].split(":").map(Number), [eh, em] = h[1].split(":").map(Number);
  const opts = [];
  for (let t = sh * 60 + sm; t <= eh * 60 + em - CONFIG.pickupSlotMinutes; t += CONFIG.pickupSlotMinutes) {
    const hh = Math.floor(t / 60), mm = t % 60;
    const label = `${((hh + 11) % 12) + 1}:${pad(mm)} ${hh >= 12 ? "PM" : "AM"}`;
    opts.push(`<option value="${label}">${label}</option>`);
  }
  sel.innerHTML = `<option value="">Select a time</option>` + opts.join("");
  if ([...sel.options].some((o) => o.value === prev)) sel.value = prev;
}

function validate(form) {
  let ok = true;
  const check = (name, test, msg) => {
    const input = form.elements[name], field = input.closest(".field");
    const good = test(input.value.trim());
    field.classList.toggle("invalid", !good);
    if (msg && !good) field.querySelector(".err").textContent = msg;
    if (!good && ok) { input.focus(); ok = false; }
  };
  check("name", (v) => v.length >= 2);
  check("phone", (v) => v.replace(/\D/g, "").length >= 7);
  check("email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  const dateVal = form.elements.date.value;
  let dateMsg = "Please choose a pickup date.";
  if (dateVal && dateVal < form.elements.date.min) dateMsg = `The earliest pickup is ${parseISO(form.elements.date.min).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}.`;
  else if (dateVal && dateVal > form.elements.date.max) dateMsg = "Please choose a date within the next month.";
  else if (dateVal && !CONFIG.hours[parseISO(dateVal).getDay()]) dateMsg = "We're closed that day. Please pick another.";
  check("date", (v) => v && v >= form.elements.date.min && v <= form.elements.date.max && !!CONFIG.hours[parseISO(v).getDay()], dateMsg);
  check("time", (v) => !!v);
  return ok;
}

function orderNumber() {
  const d = new Date();
  return `PH-${pad(d.getMonth() + 1)}${pad(d.getDate())}-${Math.floor(1000 + Math.random() * 9000)}`;
}

async function submitOrder(e) {
  e.preventDefault();
  const form = e.target, errBox = $("#formError");
  errBox.hidden = true;
  if (!validate(form)) return;

  const data = Object.fromEntries(new FormData(form));
  const lines = cartLines();
  const prettyDate = parseISO(data.date).toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  const order = {
    orderNumber: orderNumber(),
    placedAt: new Date().toISOString(),
    customer: { name: data.name.trim(), phone: data.phone.trim(), email: data.email.trim() },
    pickup: { date: data.date, prettyDate, time: data.time },
    notes: data.notes.trim(),
    items: lines.map((l) => ({ name: l.name, qty: l.qty, unitPrice: l.price, total: l.total })),
    total: cartTotal(),
    payment: "Pay at pickup",
  };

  const btn = $("#placeOrder");
  btn.disabled = true; btn.textContent = "Placing order…";
  try {
    if (CONFIG.orderEndpoint) {
      const res = await fetch(CONFIG.orderEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          _subject: `New Phileo order ${order.orderNumber} — pickup ${prettyDate} ${data.time}`,
          _replyto: order.customer.email,
          "Order number": order.orderNumber,
          Name: order.customer.name, Phone: order.customer.phone, Email: order.customer.email,
          "Pickup": `${prettyDate} at ${data.time}`,
          Items: order.items.map((i) => `${i.qty} × ${i.name} (${money(i.total)})`).join("\n"),
          Total: money(order.total) + " (pay at pickup)",
          Notes: order.notes || "—",
        }),
      });
      if (!res.ok) throw new Error("Order service returned " + res.status);
    } else {
      console.info("[Phileo] Demo mode: set CONFIG.orderEndpoint in app.js to receive orders.", order);
      await new Promise((r) => setTimeout(r, 700));
    }
    try {
      const hist = JSON.parse(localStorage.getItem("phileo-orders") || "[]");
      hist.push(order); localStorage.setItem("phileo-orders", JSON.stringify(hist.slice(-20)));
    } catch {}
    showConfirmation(order);
    cart = {}; save(); renderCart(); form.reset();
  } catch (err) {
    console.error(err);
    errBox.innerHTML = `Sorry, we couldn't send your order just now. Please try again, or call us on <a href="tel:${CONFIG.phone.replace(/[^\d+]/g, "")}">${esc(CONFIG.phone)}</a>.`;
    errBox.hidden = false;
  } finally {
    btn.disabled = false; btn.textContent = "Place Order";
  }
}

function showConfirmation(o) {
  $("#checkoutForm").hidden = true; $("#confirmView").hidden = false;
  $("#confirmNum").textContent = o.orderNumber;
  $("#confirmText").textContent = `Thank you, ${o.customer.name.split(" ")[0]}! We're getting your treats ready. Bring your order number when you collect, and you'll pay at pickup.`;
  $("#confirmDetails").innerHTML = `
    <div class="row"><span>Pickup</span><strong>${esc(o.pickup.prettyDate)}<br>${esc(o.pickup.time)}</strong></div>
    <div class="row"><span>Items</span><strong>${o.items.map((i) => `${i.qty} × ${esc(i.name)}`).join("<br>")}</strong></div>
    <div class="row"><span>Due at pickup</span><strong>${money(o.total)}</strong></div>`;
  $(".modal-card").scrollIntoView({ block: "start" });
  modal.scrollTop = 0;
}

/* =========================================================
   Toast
   ========================================================= */
let toastTimer;
function toast(msg, action, fn) {
  const t = $("#toast");
  t.innerHTML = `<span>${esc(msg)}</span>${action ? `<button>${esc(action)}</button>` : ""}`;
  if (action) t.querySelector("button").onclick = () => { t.classList.remove("show"); fn(); };
  t.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3200);
}

/* =========================================================
   Wire up
   ========================================================= */
function init() {
  bindInfo();
  renderMenu();
  renderCart();

  $("#cartOpen").addEventListener("click", openDrawer);
  $("#cartClose").addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  $("#checkoutBtn").addEventListener("click", openCheckout);
  $("#checkoutClose").addEventListener("click", closeCheckout);
  $("#confirmDone").addEventListener("click", closeCheckout);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeCheckout(); });
  $("#orderForm").addEventListener("submit", submitOrder);
  $("#orderForm [name=date]").addEventListener("change", fillTimes);
  $("#orderForm").addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("invalid"));

  $("#cartItems").addEventListener("click", (e) => {
    const q = e.target.closest("[data-qty]"), r = e.target.closest("[data-remove]");
    if (q) setQty(q.dataset.qty, (cart[q.dataset.qty] || 0) + Number(q.dataset.d));
    if (r) setQty(r.dataset.remove, 0);
    if (e.target.closest("[data-close-drawer]")) closeDrawer();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!modal.hidden) closeCheckout();
    else if (drawer.classList.contains("open")) closeDrawer();
    else if ($("#navLinks").classList.contains("open")) toggleNav(false);
  });

  // Mobile nav
  const toggleNav = (open) => {
    $("#navLinks").classList.toggle("open", open);
    $("#menuToggle").setAttribute("aria-expanded", open);
  };
  $("#menuToggle").addEventListener("click", () => toggleNav(!$("#navLinks").classList.contains("open")));
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => toggleNav(false)));

  // Header shadow
  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  // Reveal on scroll
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; io.observe(el); });
  } else $$(".reveal").forEach((el) => el.classList.add("in"));
}
init();
