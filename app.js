/* =========================================================
   PHILEO — site logic
   ---------------------------------------------------------
   EDIT HERE: everything Phileo will want to change lives in
   CONFIG, WEEK and PRODUCTS below. No other code needs touching.
   ========================================================= */

const CONFIG = {
  // Contact details (shown across the site)
  phone: "876-201-8626",
  whatsapp: "18762018626",          // country code + number, digits only
  email: "phileo.orders@gmail.com",

  // Weekly pre-order window, in Jamaica time.
  // 0 = Sunday, 1 = Monday … 6 = Saturday
  orderWindow: { openDay: 0, closeDay: 2, closeHour: 12 },   // Sun 12am → Tue 12pm
  pickupDays: { from: 4, to: 6 },                            // Thu → Sat

  // true  = checkout is only possible while pre-orders are open.
  // false = customers can order any time; it goes into the next batch.
  enforceOrderWindow: true,

  // Rules for items that must be ordered in a minimum quantity
  minimums: { cakecups: { min: 3, label: "cake cups" } },

  // WHERE ORDERS GO --------------------------------------------------------
  // Fill in ONE of these to have every order emailed to Phileo:
  //  • web3formsKey: go to https://web3forms.com, enter phileo.orders@gmail.com,
  //    and paste the Access Key they email you here (looks like
  //    "a1b2c3d4-1234-5678-9abc-def012345678").
  //  • formspreeUrl: the form link from https://formspree.io
  //    (looks like "https://formspree.io/f/abcdwxyz").
  // While both are empty, "Place Order" sends the order through WhatsApp.
  web3formsKey: "bee93057-9ba3-4b9d-b914-642eac8f9554",   // "Phileo Website Orders" form
  formspreeUrl: "",
};
const EMAIL_ORDERS = !!(CONFIG.web3formsKey || CONFIG.formspreeUrl);

// The weekly rhythm shown on the "How to Order" section
const WEEK = [
  { day: 0, name: "Sun", items: ["Pre-orders open"] },
  { day: 1, name: "Mon", items: ["Pre-orders open"] },
  { day: 2, name: "Tue", items: ["Pre-orders close 12pm", "Baking (evening)"] },
  { day: 3, name: "Wed", items: ["Baking (evening)"] },
  { day: 4, name: "Thu", items: ["Baking (evening)", "Pickups"] },
  { day: 5, name: "Fri", items: ["Baking (evening)", "Pickups"] },
  { day: 6, name: "Sat", items: ["Pickups"] },
];

// Prices are in Jamaican dollars.
// illus = which drawing to use (see ILLUSTRATIONS below)
// image = optional photo path, e.g. "assets/photos/cinnamon-roll.jpg" (replaces the drawing)
// group = links items to a minimum-quantity rule in CONFIG.minimums
const PRODUCTS = [
  { id: "ck-stuffed-choc", cat: "cookies", name: "Stuffed Chocolate", price: 400, unit: "cookie",
    desc: "A thick chocolate chunk cookie with a melty chocolate centre.", illus: "ck-stuffed-choc", tint: "#F6EADF", badge: "Stuffed" },
  { id: "ck-salted-caramel", cat: "cookies", name: "Salted Caramel", price: 400, unit: "cookie",
    desc: "Buttery and chewy, swirled with caramel and finished with sea salt.", illus: "ck-salted-caramel", tint: "#F8ECDD" },
  { id: "ck-stuffed-cheesecake", cat: "cookies", name: "Stuffed Cheesecake", price: 450, unit: "cookie",
    desc: "Golden cookie dough wrapped around a creamy cheesecake filling.", illus: "ck-stuffed-cheesecake", tint: "#FBF1E3", badge: "Stuffed" },
  { id: "ck-snickerdoodle", cat: "cookies", name: "Snickerdoodle", price: 350, unit: "cookie",
    desc: "Soft cinnamon cookie rolled in cinnamon sugar.", illus: "ck-snickerdoodle", tint: "#FBF3E8" },
  { id: "ck-stuffed-pb", cat: "cookies", name: "Stuffed Peanut Butter", price: 400, unit: "cookie",
    desc: "Peanut butter cookie with a rich peanut butter centre.", illus: "ck-stuffed-pb", tint: "#F7ECDF", badge: "Stuffed" },
  { id: "ck-banana-choco", cat: "cookies", name: "Banana Bread Choco", price: 500, unit: "cookie",
    desc: "All the flavour of our banana bread, in a chocolate chip cookie.", illus: "ck-banana-choco", tint: "#FBF0E1" },
  { id: "ck-red-velvet", cat: "cookies", name: "Red Velvet", price: 500, unit: "cookie",
    desc: "Soft red velvet crinkle cookie dusted with powdered sugar.", illus: "ck-red-velvet", tint: "#F8E3E5" },
  { id: "ck-rv-cheesecake", cat: "cookies", name: "Red Velvet Cheesecake", price: 600, unit: "cookie",
    desc: "Red velvet cookie loaded with white chocolate and a cheesecake centre.", illus: "ck-rv-cheesecake", tint: "#FBE8EC", badge: "Stuffed" },
  { id: "ck-double-choc", cat: "cookies", name: "Double Chocolate", price: 400, unit: "cookie",
    desc: "Rich cocoa cookie packed with chocolate chunks.", illus: "ck-double-choc", tint: "#F3E6E2" },
  { id: "ck-marsh-oreo", cat: "cookies", name: "Marshmallow Oreo", price: 400, unit: "cookie",
    desc: "Gooey marshmallows and Oreo pieces in a chewy cookie.", illus: "ck-marsh-oreo", tint: "#F4EEEA" },
  { id: "ck-oreo", cat: "cookies", name: "Oreo", price: 350, unit: "cookie",
    desc: "Cookies-and-cream cookie studded with Oreo chunks.", illus: "ck-oreo", tint: "#F2EEEC" },
  { id: "ck-choc-chip", cat: "cookies", name: "Choco Chip", price: 350, unit: "cookie",
    desc: "The classic: crisp edges, soft centre, lots of chocolate chips.", illus: "ck-choc-chip", tint: "#F6EADF" },

  { id: "cc-cheesecake", cat: "cakecups", group: "cakecups", name: "Cheesecake", price: 500, unit: "cup",
    desc: "Creamy cheesecake layered with buttery crumb and sweet berry sauce.",
    illus: "cup-cheesecake", tint: "#FBE8EC", badge: "Min. 3" },
  { id: "cc-chocolate", cat: "cakecups", group: "cakecups", name: "Chocolate", price: 350, unit: "cup",
    desc: "Moist chocolate cake and silky chocolate cream, layered in a cup.",
    illus: "cup-chocolate", tint: "#F3E6E2", badge: "Min. 3" },
  { id: "cc-vanilla", cat: "cakecups", group: "cakecups", name: "Vanilla", price: 300, unit: "cup",
    desc: "Soft vanilla sponge with light, fluffy vanilla cream.",
    illus: "cup-vanilla", tint: "#FBF3E4", badge: "Min. 3" },
  { id: "cc-redvelvet", cat: "cakecups", group: "cakecups", name: "Red Velvet", price: 500, unit: "cup",
    desc: "Red velvet cake layered with rich cream cheese frosting.",
    illus: "cup-redvelvet", tint: "#F8E3E5", badge: "Min. 3" },

  { id: "cinnamon-roll", cat: "flavored", name: "Cinnamon Roll", price: 600, unit: "each",
    desc: "Soft, buttery swirls of cinnamon sugar, finished with sweet glaze.",
    illus: "cinnamon-roll", tint: "#FBF0E3" },
  { id: "bread-pudding", cat: "flavored", name: "Bread Pudding", price: 2000, unit: "full",
    desc: "Rich, custardy bread pudding baked golden. Made for sharing.",
    illus: "pudding-full", tint: "#F7EDE3" },
  { id: "bread-pudding-mini", cat: "flavored", name: "Bread Pudding (Mini)", price: 500, unit: "mini",
    desc: "All the comfort of our bread pudding, in a single serving.",
    illus: "pudding-mini", tint: "#FBF2EA" },

  { id: "mbb-chocchip", cat: "banana", name: "Chocolate Chip", price: 500, unit: "mini loaf",
    desc: "Moist banana bread studded with chocolate chips.",
    illus: "loaf-choc", tint: "#F8EAE6" },
  { id: "mbb-nuts", cat: "banana", name: "Assorted Nuts", price: 700, unit: "mini loaf",
    desc: "Banana bread loaded with a crunchy mix of nuts.",
    illus: "loaf-nuts", tint: "#F4ECE2" },
  { id: "mbb-coconut", cat: "banana", name: "Coconut", price: 500, unit: "mini loaf",
    desc: "Banana bread with sweet coconut baked right in.",
    illus: "loaf-coconut", tint: "#FBF3E8" },
  { id: "mbb-caramel", cat: "banana", name: "Caramel Drizzle", price: 500, unit: "mini loaf",
    desc: "Our banana bread finished with a golden caramel drizzle.",
    illus: "loaf-caramel", tint: "#FBEFE1" },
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

// Layered dessert in a clear cup
function cakeCupSVG({ layers, cream, topping, seed = 3 }) {
  const r = rng(seed), id = `cup${gid++}`;
  // cup interior spans y 70 → 178
  let y = 178, bands = "";
  const total = layers.reduce((a, l) => a + l.h, 0), scale = 100 / total;
  layers.forEach((l, i) => {
    const h = l.h * scale, top = y - h;
    const w1 = (r() - .5) * 8, w2 = (r() - .5) * 8;
    bands += `<path d="M30 ${y + 2} L30 ${top + w1} Q70 ${top - 6 + w2} 100 ${top + w2} T170 ${top + w1} L170 ${y + 2} Z" fill="${l.c}"/>`;
    if (l.dots) for (let k = 0; k < 9; k++) bands += `<circle cx="${50 + r() * 100}" cy="${top + 4 + r() * (h - 8)}" r="${1.4 + r() * 1.6}" fill="${l.dots}" opacity=".7"/>`;
    y = top;
  });
  let top = "";
  if (topping === "strawberry") {
    top = `<g transform="translate(112 38) rotate(18)">
      <path d="M0 -22 C16 -22 22 -6 14 10 C8 22 -8 22 -14 10 C-22 -6 -16 -22 0 -22Z" fill="#D63447"/>
      <path d="M0 -22 C10 -22 15 -10 10 2" stroke="#F07A86" stroke-width="3" fill="none" opacity=".6"/>
      ${[[-6, -8], [5, -12], [8, 2], [-8, 4], [0, 12], [0, -2]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="1.3" ry="2" fill="#F8E08E"/>`).join("")}
      <path d="M-12 -22 L-4 -18 L0 -28 L4 -18 L12 -22 L6 -14 L-6 -14Z" fill="#4E8B3A"/></g>`;
  } else if (topping === "shavings") {
    for (let k = 0; k < 10; k++) top += `<rect x="${72 + r() * 56}" y="${40 + r() * 22}" width="${7 + r() * 6}" height="3" rx="1.5" fill="${k % 2 ? "#3B2418" : "#5E3A27"}" transform="rotate(${r() * 180} ${100} ${52})"/>`;
  } else if (topping === "sprinkles") {
    const cols = ["#E58FA6", "#F2C14E", "#8CC7D8", "#B79BE0", "#fff"];
    for (let k = 0; k < 16; k++) { const x = 70 + r() * 60, yy = 40 + r() * 24; top += `<rect x="${x}" y="${yy}" width="7" height="2.6" rx="1.3" fill="${cols[k % 5]}" transform="rotate(${r() * 180} ${x} ${yy})"/>`; }
  } else if (topping === "crumbs") {
    for (let k = 0; k < 12; k++) top += `<path d="${blob(72 + r() * 56, 42 + r() * 20, 2.5 + r() * 2.5, .5, 6, r)}" fill="#A3242F"/>`;
  }
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs><clipPath id="${id}"><path d="M44 68 L156 68 L146 180 Q145 188 136 188 L64 188 Q55 188 54 180 Z"/></clipPath>
      <linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".25" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient></defs>
    <ellipse cx="100" cy="190" rx="58" ry="6" fill="#2B2220" opacity=".12"/>
    <g clip-path="url(#${id})">${bands}<rect x="30" y="60" width="140" height="10" fill="${cream}"/></g>
    <path d="M58 72 C50 52 74 40 86 46 C88 30 116 28 120 44 C138 38 152 56 142 72 Z" fill="${cream}"/>
    <path d="M72 60 C84 52 104 52 120 58" stroke="#fff" stroke-width="3" fill="none" opacity=".7" stroke-linecap="round"/>
    ${top}
    <path d="M44 68 L156 68 L146 180 Q145 188 136 188 L64 188 Q55 188 54 180 Z" fill="url(#${id}g)" stroke="#C9C2BE" stroke-width="2" stroke-opacity=".7"/>
    <path d="M42 66 L158 66" stroke="#D8D2CF" stroke-width="4" stroke-linecap="round"/>
    <path d="M60 80 L66 170" stroke="#fff" stroke-width="4" opacity=".55" stroke-linecap="round"/>
  </svg>`;
}

// Top view of a glazed cinnamon roll
function cinnamonRollSVG() {
  const r = rng(17), id = `cr${gid++}`;
  let spiral = "M100 100";
  for (let t = 0.3; t < 6 * Math.PI; t += 0.25) {
    const rad = 4.2 * t;
    spiral += ` L${(100 + Math.cos(t) * rad).toFixed(1)} ${(100 + Math.sin(t) * rad).toFixed(1)}`;
  }
  let icing = "";
  for (let k = 0; k < 5; k++) {
    const y0 = 50 + k * 24 + (r() - .5) * 6;
    icing += `<path d="M${46 + r() * 8} ${y0} C80 ${y0 - 14} 110 ${y0 + 16} ${150 - r() * 8} ${y0 - 4}" stroke="#FFF8EE" stroke-width="${6 + r() * 3}" fill="none" stroke-linecap="round" opacity=".92"/>`;
  }
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="${id}" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#E9B77C"/><stop offset=".7" stop-color="#C98A4E"/><stop offset="1" stop-color="#A3683A"/></radialGradient></defs>
    <path d="${blob(100, 104, 82, .06, 12, r)}" fill="#8C5530" opacity=".5"/>
    <path d="${blob(100, 100, 82, .06, 12, r)}" fill="url(#${id})"/>
    <path d="${spiral}" stroke="#7A4220" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/>
    <path d="${spiral}" stroke="#E7B77E" stroke-width="2" fill="none" opacity=".5" transform="translate(-2 -2)"/>
    ${icing}
  </svg>`;
}

// Bread pudding: full dish or mini ramekin
function breadPuddingSVG({ mini = false }) {
  const r = rng(mini ? 5 : 23);
  let cubes = "";
  const [x0, x1, y0, y1] = mini ? [60, 140, 70, 112] : [34, 166, 62, 128];
  for (let k = 0; k < (mini ? 14 : 34); k++) {
    const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), s = (mini ? 9 : 11) + r() * 5;
    const c = ["#E2A85F", "#C98A4E", "#F0C27E", "#B9783F"][k % 4];
    cubes += `<rect x="${x - s / 2}" y="${y - s / 2}" width="${s}" height="${s * .8}" rx="3.5" fill="${c}" transform="rotate(${(r() - .5) * 50} ${x} ${y})"/>`;
  }
  for (let k = 0; k < (mini ? 5 : 12); k++) cubes += `<ellipse cx="${x0 + r() * (x1 - x0)}" cy="${y0 + r() * (y1 - y0)}" rx="3" ry="2.2" fill="#4A2418"/>`;
  for (let k = 0; k < (mini ? 10 : 24); k++) cubes += `<circle cx="${x0 + r() * (x1 - x0)}" cy="${y0 + r() * (y1 - y0)}" r="1.2" fill="#fff" opacity=".8"/>`;
  if (mini) return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="176" rx="62" ry="9" fill="#2B2220" opacity=".12"/>
    <path d="M44 92 L52 160 Q100 178 148 160 L156 92 Z" fill="#FFFDFB" stroke="#E2D8D2" stroke-width="2"/>
    <path d="M50 110 Q100 124 150 110 M51 126 Q100 140 149 126 M52 142 Q100 156 148 142" stroke="#EFE6E0" stroke-width="3" fill="none"/>
    <ellipse cx="100" cy="92" rx="56" ry="24" fill="#FFFDFB" stroke="#E2D8D2" stroke-width="2"/>
    <ellipse cx="100" cy="92" rx="46" ry="18" fill="#C98A4E"/>
    <clipPath id="pm${gid}"><ellipse cx="100" cy="92" rx="46" ry="18"/></clipPath>
    <g clip-path="url(#pm${gid++})" transform="translate(0 0)">${cubes}</g>
  </svg>`;
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="100" cy="172" rx="88" ry="9" fill="#2B2220" opacity=".12"/>
    <rect x="14" y="44" width="172" height="112" rx="22" fill="#FFFDFB" stroke="#E2D8D2" stroke-width="2"/>
    <rect x="6" y="84" width="14" height="30" rx="7" fill="#F4ECE6" stroke="#E2D8D2" stroke-width="2"/>
    <rect x="180" y="84" width="14" height="30" rx="7" fill="#F4ECE6" stroke="#E2D8D2" stroke-width="2"/>
    <rect x="26" y="54" width="148" height="88" rx="14" fill="#C98A4E"/>
    <clipPath id="pf${gid}"><rect x="26" y="54" width="148" height="88" rx="14"/></clipPath>
    <g clip-path="url(#pf${gid++})">${cubes}</g>
  </svg>`;
}

// Mini banana bread loaf with toppings
function loafSVG({ chips = false, nuts = false, coconut = false, caramel = false, seed = 3 }) {
  const r = rng(seed), id = `l${gid++}`;
  let bits = "";
  if (chips) for (let i = 0; i < 16; i++) bits += `<path d="${blob(40 + r() * 140, 104 + r() * 46, 4 + r() * 2, .5, 6, r)}" fill="#3B2418"/>`;
  if (nuts) for (let i = 0; i < 10; i++) bits += `<path d="${blob(40 + r() * 140, 66 + r() * 18, 6 + r() * 3, .5, 7, r)}" fill="${["#A47148", "#C89A62", "#7E5232"][i % 3]}" stroke="#6A4428" stroke-width="1"/>`;
  if (coconut) for (let i = 0; i < 26; i++) { const x = 40 + r() * 140, y = 58 + r() * 30; bits += `<rect x="${x}" y="${y}" width="${8 + r() * 5}" height="2.4" rx="1.2" fill="#FFFDF7" transform="rotate(${(r() - .5) * 140} ${x} ${y})"/>`; }
  if (caramel) bits += `<path d="M30 70 C46 62 52 96 66 78 C80 60 84 104 100 76 C114 54 120 100 136 74 C150 54 158 96 172 70 C182 60 190 74 192 80" stroke="#C7802E" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M30 70 C46 62 52 96 66 78 C80 60 84 104 100 76 C114 54 120 100 136 74 C150 54 158 96 172 70" stroke="#F2B865" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>`;
  return `<svg viewBox="0 0 220 180" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="${id}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A5530"/><stop offset="1" stop-color="#5E3920"/></linearGradient>
      <linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B57A45"/><stop offset=".6" stop-color="#8E5A31"/><stop offset="1" stop-color="#6E4326"/></linearGradient>
    </defs>
    <ellipse cx="110" cy="165" rx="92" ry="9" fill="#2B2220" opacity=".12"/>
    <path d="M22 86 Q20 160 34 160 L186 160 Q200 160 198 86 Z" fill="url(#${id}a)"/>
    <path d="M18 92 C16 52 58 40 110 40 C162 40 204 52 202 92 C202 100 196 104 186 102 L34 102 C24 104 18 100 18 92Z" fill="url(#${id}b)"/>
    <path d="M44 72 C74 56 146 56 176 72" stroke="#E3B07A" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>
    <g transform="translate(110 54) rotate(-8)">
      <path d="M-52 0 C-40 -14 40 -14 52 0 C40 8 -40 8 -52 0Z" fill="#F3D98B"/>
      <path d="M-46 0 C-34 -9 34 -9 46 0" stroke="#D9B45C" stroke-width="1.6" fill="none"/>
    </g>
    ${bits}
  </svg>`;
}

// Top-down cookie with optional toppings / fillings
function cookieSVG(o) {
  const { base, edge, light, seed = 7 } = o;
  const r = rng(seed), id = `ck${gid++}`;
  const outline = blob(100, 100, 82, 0.1, 14, r);
  let under = "", bits = "";
  // baked cracks
  for (let i = 0; i < (o.crackCount || 7); i++) {
    const a = r() * Math.PI * 2, d = 18 + r() * 48, l = 10 + r() * 18;
    const x = 100 + Math.cos(a) * d, y = 100 + Math.sin(a) * d;
    bits += `<path d="M${x.toFixed(1)},${y.toFixed(1)} q${((r() - .5) * 14).toFixed(1)},${((r() - .5) * 14).toFixed(1)} ${(Math.cos(a + 1.4) * l).toFixed(1)},${(Math.sin(a + 1.4) * l).toFixed(1)}" stroke="${o.crackColor || light}" stroke-width="2.6" stroke-linecap="round" fill="none" opacity=".6"/>`;
  }
  // powdered-sugar crinkle (red velvet)
  if (o.crinkle) for (let i = 0; i < 9; i++) {
    const a = r() * Math.PI * 2, d = r() * 55;
    bits += `<path d="${blob(100 + Math.cos(a) * d, 100 + Math.sin(a) * d, 10 + r() * 10, .7, 7, r)}" fill="#FFF8F4" opacity=".92"/>`;
  }
  // stuffed / gooey centre peeking through a split
  if (o.center) {
    bits += `<path d="${blob(102, 98, 26, .5, 9, r)}" fill="${o.center}"/>`;
    bits += `<path d="${blob(98, 94, 12, .6, 7, r)}" fill="${o.centerHi || "#fff"}" opacity=".35"/>`;
  }
  // peanut-butter fork marks
  if (o.fork) for (const ang of [35, -55]) for (let k = -2; k <= 2; k++)
    bits += `<path d="M${100 + k * 14},40 L${100 + k * 14},160" stroke="${edge}" stroke-width="3.4" opacity=".35" transform="rotate(${ang} 100 100)" clip-path="url(#${id}c)"/>`;
  (o.chips || []).forEach(({ color, count, size, hi, shape }) => {
    for (let i = 0; i < count; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 62;
      const cx = 100 + Math.cos(a) * d, cy = 100 + Math.sin(a) * d, s = size * (0.75 + r() * 0.5);
      if (shape === "rect") bits += `<rect x="${(cx - s).toFixed(1)}" y="${(cy - s * .8).toFixed(1)}" width="${(s * 2).toFixed(1)}" height="${(s * 1.6).toFixed(1)}" rx="${(s * .5).toFixed(1)}" fill="${color}" transform="rotate(${(r() * 90).toFixed(0)} ${cx.toFixed(1)} ${cy.toFixed(1)})"/>`;
      else bits += `<path d="${blob(cx, cy, s, 0.45, 6, r)}" fill="${color}"/>`;
      if (hi) bits += `<ellipse cx="${(cx - s * .3).toFixed(1)}" cy="${(cy - s * .35).toFixed(1)}" rx="${(s * .35).toFixed(1)}" ry="${(s * .18).toFixed(1)}" fill="${hi}" opacity=".7"/>`;
    }
  });
  // caramel drizzle
  if (o.drizzle) bits += `<path d="M30,70 C55,55 60,95 85,78 C110,60 112,108 138,88 C160,72 165,112 175,100 M40,120 C62,104 75,140 100,122 C122,106 135,146 162,128" stroke="${o.drizzle}" stroke-width="6" fill="none" stroke-linecap="round" clip-path="url(#${id}c)"/><path d="M30,70 C55,55 60,95 85,78 C110,60 112,108 138,88" stroke="#F7C98A" stroke-width="2" fill="none" opacity=".7" clip-path="url(#${id}c)"/>`;
  // flaky salt / cinnamon sugar
  if (o.salt) for (let i = 0; i < 16; i++) {
    const a = r() * Math.PI * 2, d = r() * 60, x = 100 + Math.cos(a) * d, y = 100 + Math.sin(a) * d;
    bits += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(3 + r() * 3).toFixed(1)}" height="${(3 + r() * 2.5).toFixed(1)}" rx=".8" fill="#fff" opacity=".95" transform="rotate(${(r() * 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  if (o.sugar) for (let i = 0; i < 70; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r()) * 74;
    bits += `<circle cx="${(100 + Math.cos(a) * d).toFixed(1)}" cy="${(100 + Math.sin(a) * d).toFixed(1)}" r="${(0.8 + r() * 1.3).toFixed(1)}" fill="${i % 3 ? "#8A4F25" : "#FFF3DC"}" opacity=".75"/>`;
  }
  return `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
    <defs><radialGradient id="${id}" cx="42%" cy="38%" r="70%"><stop offset="0" stop-color="${light}"/><stop offset=".55" stop-color="${base}"/><stop offset="1" stop-color="${edge}"/></radialGradient>
    <clipPath id="${id}c"><path d="${outline}"/></clipPath></defs>
    <path d="${outline}" fill="${edge}" transform="translate(0 6)" opacity=".5"/>
    <path d="${outline}" fill="url(#${id})"/>
    ${under}${bits}
  </svg>`;
}
const GOLD = { base: "#C98F55", edge: "#9A6236", light: "#E6B57E" };
const CHIP = { color: "#3B2418", hi: "#6E4A35" };

const ILLUSTRATIONS = {
  "ck-stuffed-choc": () => cookieSVG({ ...GOLD, seed: 21, center: "#3B2418", centerHi: "#8A5A3C", chips: [{ ...CHIP, count: 9, size: 8 }] }),
  "ck-salted-caramel": () => cookieSVG({ base: "#C48A4E", edge: "#93602F", light: "#E2AE74", seed: 44, drizzle: "#B8702A", salt: true, chips: [{ color: "#D9963F", count: 5, size: 6 }] }),
  "ck-stuffed-cheesecake": () => cookieSVG({ base: "#D2A064", edge: "#A06F3C", light: "#ECC58F", seed: 31, center: "#FFF4E2", centerHi: "#FFFFFF", chips: [{ ...CHIP, count: 5, size: 6 }] }),
  "ck-snickerdoodle": () => cookieSVG({ base: "#DDB57A", edge: "#B08550", light: "#F3D7A6", seed: 12, sugar: true, crackCount: 10, crackColor: "#B8874F" }),
  "ck-stuffed-pb": () => cookieSVG({ base: "#D49A55", edge: "#A56C31", light: "#EDBF7F", seed: 57, fork: true, center: "#B8732F", centerHi: "#F0B56A", chips: [{ color: "#F4DDB0", count: 8, size: 5, shape: "rect" }] }),
  "ck-banana-choco": () => cookieSVG({ base: "#C08A52", edge: "#8E5E31", light: "#DDAE77", seed: 63, chips: [{ ...CHIP, count: 10, size: 6.5 }, { color: "#F3DA8B", count: 4, size: 7 }] }),
  "ck-red-velvet": () => cookieSVG({ base: "#B0293A", edge: "#7E1626", light: "#D04A5A", seed: 77, crinkle: true, crackColor: "#E0707E" }),
  "ck-rv-cheesecake": () => cookieSVG({ base: "#AE2A3A", edge: "#7A1525", light: "#CC4656", seed: 81, center: "#FFF4E8", centerHi: "#FFFFFF", crackColor: "#D86A78", chips: [{ color: "#FFF8EE", count: 7, size: 6, shape: "rect" }] }),
  "ck-double-choc": () => cookieSVG({ base: "#5E3A27", edge: "#3D2418", light: "#7E513A", seed: 9, crackColor: "#8C624A", chips: [{ color: "#2A160D", count: 10, size: 7, hi: "#5A3A2A" }] }),
  "ck-marsh-oreo": () => cookieSVG({ ...GOLD, seed: 91, chips: [{ color: "#1E1514", count: 6, size: 7.5, shape: "rect" }, { color: "#FFFDF8", count: 8, size: 6, shape: "rect" }, { ...CHIP, count: 4, size: 5 }] }),
  "ck-oreo": () => cookieSVG({ base: "#C99860", edge: "#986838", light: "#E6BC86", seed: 103, chips: [{ color: "#1E1514", count: 11, size: 7, shape: "rect" }, { color: "#FFF8EE", count: 5, size: 4 }] }),
  "ck-choc-chip": () => cookieSVG({ ...GOLD, seed: 117, chips: [{ ...CHIP, count: 12, size: 6.5 }] }),

  "cup-cheesecake": () => cakeCupSVG({ seed: 4, cream: "#FFF6EC", topping: "strawberry",
    layers: [{ c: "#C8955A", h: 18, dots: "#8E5E30" }, { c: "#FFF1DE", h: 26 }, { c: "#D2384C", h: 12 }, { c: "#FFF1DE", h: 24 }, { c: "#E05A6B", h: 10 }] }),
  "cup-chocolate": () => cakeCupSVG({ seed: 9, cream: "#9A6A4C", topping: "shavings",
    layers: [{ c: "#4A2C1E", h: 24, dots: "#2A160D" }, { c: "#8A5A3C", h: 18 }, { c: "#4A2C1E", h: 24, dots: "#2A160D" }, { c: "#8A5A3C", h: 18 }] }),
  "cup-vanilla": () => cakeCupSVG({ seed: 12, cream: "#FFFBF2", topping: "sprinkles",
    layers: [{ c: "#F1D08E", h: 24, dots: "#D9AE62" }, { c: "#FFF8EA", h: 16 }, { c: "#F1D08E", h: 24, dots: "#D9AE62" }, { c: "#FFF8EA", h: 18 }] }),
  "cup-redvelvet": () => cakeCupSVG({ seed: 15, cream: "#FFF8EE", topping: "crumbs",
    layers: [{ c: "#A3242F", h: 24, dots: "#6E141C" }, { c: "#FFF4E6", h: 16 }, { c: "#A3242F", h: 24, dots: "#6E141C" }, { c: "#FFF4E6", h: 18 }] }),
  "cinnamon-roll": () => cinnamonRollSVG(),
  "pudding-full": () => breadPuddingSVG({}),
  "pudding-mini": () => breadPuddingSVG({ mini: true }),
  "loaf-choc": () => loafSVG({ chips: true, seed: 8 }),
  "loaf-nuts": () => loafSVG({ nuts: true, seed: 13 }),
  "loaf-coconut": () => loafSVG({ coconut: true, seed: 21 }),
  "loaf-caramel": () => loafSVG({ caramel: true, seed: 5 }),
};
const illus = (key) => (ILLUSTRATIONS[key] || ILLUSTRATIONS["loaf-choc"])();

/* =========================================================
   Helpers
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
const byId = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = (n) => String(n).padStart(2, "0");
const ICON_PLUS = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10"/></svg>`;
const ICON_MINUS = `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10"/></svg>`;
const ICON_WA = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.6-1.2A9 9 0 1 0 12 3Z"/><path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 1c-1.2-.5-2.5-1.8-3-3l1-1-1-2L9 8.5Z"/></svg>`;
const waLink = (text) => `https://wa.me/${CONFIG.whatsapp}${text ? "?text=" + encodeURIComponent(text) : ""}`;

/* =========================================================
   Weekly pre-order window (Jamaica time, UTC-5, no DST)
   For testing, add ?now=2026-12-21T10:00 to the page URL.
   ========================================================= */
const DAY = 864e5;
function jmNow() {
  let t = Date.now();
  const q = new URLSearchParams(location.search).get("now");
  if (q) { const p = Date.parse(/[zZ]|[+-]\d\d:?\d\d$/.test(q) ? q : q + "-05:00"); if (!isNaN(p)) t = p; }
  return new Date(t - 5 * 3600e3); // read with getUTC* to get Jamaica wall-clock time
}
const dayStart = (d) => new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
const addDays = (d, n) => new Date(d.getTime() + n * DAY);
const fmtDate = (d, opts = { weekday: "long", month: "short", day: "numeric" }) => d.toLocaleDateString("en-US", { timeZone: "UTC", ...opts });
const fmtShort = (d) => fmtDate(d, { weekday: "short", month: "short", day: "numeric" });

function orderStatus() {
  const now = jmNow(), W = CONFIG.orderWindow, P = CONFIG.pickupDays;
  const today = dayStart(now);
  const weekStart = addDays(today, -((now.getUTCDay() - W.openDay + 7) % 7)); // most recent opening day
  const closeAt = new Date(addDays(weekStart, (W.closeDay - W.openDay + 7) % 7).getTime() + W.closeHour * 3600e3);
  const open = now >= weekStart && now < closeAt;
  const nextOpen = addDays(weekStart, 7);
  const batchStart = open ? weekStart : nextOpen;
  const pickupFrom = addDays(batchStart, (P.from - W.openDay + 7) % 7);
  const pickupTo = addDays(batchStart, (P.to - W.openDay + 7) % 7);
  return { now, open, closeAt, nextOpen, pickupFrom, pickupTo, msLeft: closeAt - now,
    canOrder: open || !CONFIG.enforceOrderWindow };
}
function timeLeft(ms) {
  const m = Math.max(0, Math.floor(ms / 6e4)), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
  if (d) return `${d}d ${h}h`;
  if (h) return `${h}h ${mm}m`;
  return `${mm}m`;
}
function renderStatus() {
  const s = orderStatus();
  const pickups = `${fmtShort(s.pickupFrom)} – ${fmtShort(s.pickupTo)}`;
  const closeTxt = `${fmtDate(s.closeAt, { weekday: "long" })} ${s.closeAt.getUTCHours() % 12 || 12}${s.closeAt.getUTCHours() < 12 ? "am" : "pm"}`;
  const announce = s.open
    ? `Pre-orders are open · Closing ${closeTxt} · Pickups ${pickups}`
    : `Pre-orders open ${fmtDate(s.nextOpen)} · Pickups Thursday – Saturday`;
  $("#announceText").textContent = announce;

  const pill = s.open
    ? `<span class="pulse"></span><span><strong>Pre-orders are open</strong> · closes in ${timeLeft(s.msLeft)}</span>`
    : `<span class="pulse off"></span><span><strong>Pre-orders closed</strong> · reopen ${fmtDate(s.nextOpen)}</span>`;
  $$("[data-status-pill]").forEach((el) => { el.innerHTML = pill; el.classList.toggle("is-open", s.open); });

  $$("[data-batch]").forEach((el) => {
    el.textContent = s.open || !CONFIG.enforceOrderWindow
      ? `This batch is ready for pickup ${pickups}.`
      : `Next batch: order ${fmtDate(s.nextOpen)} – ${fmtDate(addDays(s.nextOpen, (CONFIG.orderWindow.closeDay - CONFIG.orderWindow.openDay + 7) % 7), { weekday: "long" })} ${CONFIG.orderWindow.closeHour % 12 || 12}${CONFIG.orderWindow.closeHour < 12 ? "am" : "pm"}, pickup ${pickups}.`;
  });
  renderCartFooter();
  return s;
}

/* =========================================================
   Business info + static bits
   ========================================================= */
function bindInfo() {
  $$("[data-bind]").forEach((el) => { const v = CONFIG[el.dataset.bind]; if (v != null) el.textContent = v; });
  $$("[data-bind-href]").forEach((el) => {
    const k = el.dataset.bindHref;
    if (k === "tel") el.href = "tel:+1" + CONFIG.phone.replace(/\D/g, "");
    else if (k === "mailto") el.href = "mailto:" + CONFIG.email;
    else if (k === "whatsapp") el.href = waLink(el.dataset.waText || "");
  });
  $("#year").textContent = new Date().getFullYear();
  $$("[data-illus]").forEach((el) => (el.innerHTML = illus(el.dataset.illus)));

  const today = jmNow().getUTCDay();
  $("#weekStrip").innerHTML = WEEK.map((w) => `
    <li class="${w.day === today ? "today" : ""} ${w.items.some((i) => /pickup/i.test(i)) ? "pick" : ""} ${w.items.some((i) => /pre-order/i.test(i)) ? "order" : ""}">
      <span class="wday">${w.name}</span>
      ${w.items.map((i) => `<span class="witem">${esc(i)}</span>`).join("")}
    </li>`).join("");
}

/* =========================================================
   Menu
   ========================================================= */
const CAT_LABEL = { cookies: "Cookie", cakecups: "Cake Cup", flavored: "Flavored Bread", banana: "Mini Banana Bread" };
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
          <button class="add-btn" data-add="${p.id}" aria-label="Add ${esc(p.name)} ${CAT_LABEL[p.cat]} to your box">${ICON_PLUS}<span>Add</span></button>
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
    const p = byId[btn.dataset.add];
    // First cake cup added? Start at the minimum so customers don't trip over it.
    const rule = p.group && CONFIG.minimums[p.group];
    const qty = rule && groupCount(p.group) === 0 ? rule.min : 1;
    addToCart(p.id, qty);
    btn.classList.add("added");
    btn.querySelector("span").textContent = "Added";
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { btn.classList.remove("added"); btn.querySelector("span").textContent = "Add"; }, 1400);
  });
}

/* =========================================================
   Cart
   ========================================================= */
const CART_KEY = "phileo-cart-v2";
let cart = {};
try { cart = JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch { cart = {}; }
for (const id of Object.keys(cart)) if (!byId[id]) delete cart[id];

const save = () => { try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch {} };
const cartLines = () => Object.entries(cart).map(([id, qty]) => ({ ...byId[id], qty, total: byId[id].price * qty }));
const cartCount = () => Object.values(cart).reduce((a, b) => a + b, 0);
const cartTotal = () => cartLines().reduce((a, l) => a + l.total, 0);
const groupCount = (g) => cartLines().filter((l) => l.group === g).reduce((a, l) => a + l.qty, 0);
function cartProblems() {
  return Object.entries(CONFIG.minimums).flatMap(([g, rule]) => {
    const n = groupCount(g);
    return n > 0 && n < rule.min ? [`Cake cups have a minimum of ${rule.min} (mix and match flavours). You have ${n}. Add ${rule.min - n} more.`] : [];
  });
}

function addToCart(id, qty) {
  cart[id] = (cart[id] || 0) + qty;
  if (cart[id] <= 0) delete cart[id];
  save(); renderCart();
  const cb = $("#cartOpen");
  cb.classList.remove("bump"); void cb.offsetWidth; cb.classList.add("bump");
  if (qty > 0) toast(`${qty > 1 ? qty + " × " : ""}${byId[id].name} added to your box`, "View box", openDrawer);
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
        <p>Fill it with something sweet. Everything is baked fresh in our weekly batch.</p>
        <a href="#menu" class="btn btn-primary" data-close-drawer>Browse the Menu</a>
      </div>`;
    return;
  }
  $("#cartItems").innerHTML = lines.map((l) => `
    <div class="line-item">
      <div class="line-art" style="--tint:${l.tint}"><div>${illus(l.illus)}</div></div>
      <div class="line-info">
        <h4>${esc(l.name)}</h4>
        <p class="unit">${CAT_LABEL[l.cat]} · ${money(l.price)} / ${esc(l.unit)}</p>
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
  renderCartFooter();
}

function renderCartFooter() {
  if (!cartCount()) return;
  const s = orderStatus(), problems = cartProblems(), btn = $("#checkoutBtn"), warn = $("#cartWarn");
  warn.hidden = !problems.length && s.canOrder;
  if (problems.length) warn.innerHTML = problems.map(esc).join("<br>");
  else if (!s.canOrder) warn.innerHTML = `Pre-orders are closed right now. Your box is saved, so come back <strong>${esc(fmtDate(s.nextOpen))}</strong> to place your order.`;
  btn.disabled = !!problems.length || !s.canOrder;
  btn.querySelector("span").textContent = s.canOrder ? "Checkout" : `Opens ${fmtDate(s.nextOpen, { weekday: "long" })}`;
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
  renderStatus();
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
  const s = renderStatus();
  if (!cartCount() || cartProblems().length || !s.canOrder) return;
  closeDrawer();
  $("#checkoutForm").hidden = false; $("#confirmView").hidden = true;
  renderSummary();
  $("#placeOrder").textContent = EMAIL_ORDERS ? "Place Order" : "Send Order on WhatsApp";
  $("#altWhatsapp").hidden = !EMAIL_ORDERS;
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
    `<li><span><b>${l.qty}×</b>${esc(l.name)} <em>${esc(CAT_LABEL[l.cat])}</em></span><span>${money(l.total)}</span></li>`).join("");
  $("#summaryTotal").textContent = money(cartTotal());
}

function validate(form) {
  let ok = true;
  const check = (name, test) => {
    const input = form.elements[name], field = input.closest(".field");
    const good = test(input.value.trim());
    field.classList.toggle("invalid", !good);
    if (!good && ok) { input.focus(); ok = false; }
  };
  check("name", (v) => v.length >= 2);
  check("phone", (v) => v.replace(/\D/g, "").length >= 7);
  check("email", (v) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v));
  return ok;
}

function orderNumber() {
  const d = jmNow();
  return `PH-${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}-${Math.floor(1000 + Math.random() * 9000)}`;
}

function orderMessage(o) {
  return [
    `Hi Phileo! I'd like to place a pre-order 💕`,
    `Order: ${o.orderNumber}`,
    ``,
    ...o.items.map((i) => `• ${i.qty} × ${i.name} (${i.category}): ${money(i.total)}`),
    ``,
    `Total: ${money(o.total)} JMD`,
    ``,
    `Name: ${o.customer.name}`,
    `Phone: ${o.customer.phone}`,
    o.customer.email ? `Email: ${o.customer.email}` : null,
    o.notes ? `Notes: ${o.notes}` : null,
    ``,
    `Pickup batch: ${o.batch}`,
  ].filter((x) => x !== null).join("\n");
}

async function submitOrder(e) {
  e.preventDefault();
  const form = e.target, errBox = $("#formError");
  errBox.hidden = true;
  const s = orderStatus();
  if (!s.canOrder) { errBox.textContent = "Pre-orders have just closed. Your box is saved for the next window."; errBox.hidden = false; return; }
  if (!validate(form)) return;

  const data = Object.fromEntries(new FormData(form));
  const order = {
    orderNumber: orderNumber(),
    placedAt: new Date().toISOString(),
    customer: { name: data.name.trim(), phone: data.phone.trim(), email: data.email.trim() },
    notes: data.notes.trim(),
    items: cartLines().map((l) => ({ name: l.name, category: CAT_LABEL[l.cat], qty: l.qty, unitPrice: l.price, total: l.total })),
    total: cartTotal(),
    batch: `${fmtShort(s.pickupFrom)} – ${fmtShort(s.pickupTo)}`,
  };
  const msg = orderMessage(order);

  const btn = $("#placeOrder");
  try {
    if (EMAIL_ORDERS) {
      btn.disabled = true; btn.textContent = "Placing order…";
      const subject = `New Phileo pre-order ${order.orderNumber} — ${order.customer.name} — ${money(order.total)} JMD`;
      const fields = {
        "Order number": order.orderNumber,
        Name: order.customer.name, Phone: order.customer.phone, Email: order.customer.email || "—",
        Items: order.items.map((i) => `${i.qty} × ${i.name} (${i.category}): ${money(i.total)}`).join("\n"),
        Total: money(order.total) + " JMD",
        "Pickup batch": order.batch,
        Notes: order.notes || "—",
      };
      const [url, payload] = CONFIG.web3formsKey
        ? ["https://api.web3forms.com/submit", { access_key: CONFIG.web3formsKey, subject, from_name: "Phileo Website",
            ...(order.customer.email ? { replyto: order.customer.email } : {}), ...fields }]
        : [CONFIG.formspreeUrl, { _subject: subject, ...(order.customer.email ? { _replyto: order.customer.email } : {}), ...fields }];
      // Don't leave customers waiting if the email service is slow: give up
      // after 15 seconds and offer WhatsApp instead.
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 15000);
      const res = await fetch(url, {
        signal: ctrl.signal,
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload),
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error("Order service returned " + res.status);
      const out = await res.json().catch(() => ({}));
      if (out.success === false || out.success === "false") throw new Error(out.message || "Order service rejected the order");
      showConfirmation(order, msg, "email");
    } else {
      window.open(waLink(msg), "_blank", "noopener");
      showConfirmation(order, msg, "whatsapp");
    }
    try {
      const hist = JSON.parse(localStorage.getItem("phileo-orders") || "[]");
      hist.push(order); localStorage.setItem("phileo-orders", JSON.stringify(hist.slice(-20)));
    } catch {}
    cart = {}; save(); renderCart(); form.reset();
  } catch (err) {
    console.error(err);
    errBox.innerHTML = `Sorry, we couldn't send your order just now. Please <a href="${waLink(msg)}" target="_blank" rel="noopener">send it on WhatsApp</a> instead, or call ${esc(CONFIG.phone)}.`;
    errBox.hidden = false;
  } finally {
    btn.disabled = false; btn.textContent = EMAIL_ORDERS ? "Place Order" : "Send Order on WhatsApp";
  }
}

function showConfirmation(o, msg, via) {
  $("#checkoutForm").hidden = true; $("#confirmView").hidden = false;
  $("#confirmNum").textContent = o.orderNumber;
  const first = esc(o.customer.name.split(" ")[0]);
  $("#confirmTitle").textContent = via === "whatsapp" ? "Almost done!" : "Your order is in!";
  $("#confirmText").innerHTML = via === "whatsapp"
    ? `Thank you, ${first}! WhatsApp has opened with your order written out. <strong>Press send in WhatsApp</strong> to complete it. We'll message you with your pickup day and location when your treats are ready.`
    : `Thank you, ${first}! We'll message you with your pickup day and location when your treats are ready.`;
  $("#confirmDetails").innerHTML = `
    <div class="row"><span>Items</span><strong>${o.items.map((i) => `${i.qty} × ${esc(i.name)}`).join("<br>")}</strong></div>
    <div class="row"><span>Total</span><strong>${money(o.total)} JMD</strong></div>
    <div class="row"><span>Pickup</span><strong>${esc(o.batch)}<br><em>Location sent when ready</em></strong></div>`;
  const resend = $("#confirmWhatsapp");
  resend.href = waLink(msg);
  resend.querySelector("span").textContent = via === "whatsapp" ? "WhatsApp didn't open? Send it here" : "Also send on WhatsApp";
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
  renderStatus();
  setInterval(renderStatus, 30000);
  $$("[data-wa-icon]").forEach((el) => el.insertAdjacentHTML("afterbegin", ICON_WA));

  $("#cartOpen").addEventListener("click", openDrawer);
  $("#cartClose").addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  $("#checkoutBtn").addEventListener("click", openCheckout);
  $("#checkoutClose").addEventListener("click", closeCheckout);
  $("#confirmDone").addEventListener("click", closeCheckout);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeCheckout(); });
  $("#orderForm").addEventListener("submit", submitOrder);
  $("#orderForm").addEventListener("input", (e) => e.target.closest(".field")?.classList.remove("invalid"));
  $("#altWhatsapp").addEventListener("click", (e) => {
    e.preventDefault();
    const f = $("#orderForm"), s = orderStatus();
    const msg = orderMessage({
      orderNumber: "(via website)", customer: { name: f.name.value || "—", phone: f.phone.value || "—", email: f.email.value },
      notes: f.notes.value, items: cartLines().map((l) => ({ name: l.name, category: CAT_LABEL[l.cat], qty: l.qty, total: l.total })),
      total: cartTotal(), batch: `${fmtShort(s.pickupFrom)} – ${fmtShort(s.pickupTo)}`,
    });
    window.open(waLink(msg), "_blank", "noopener");
  });

  $("#cartItems").addEventListener("click", (e) => {
    const q = e.target.closest("[data-qty]"), r = e.target.closest("[data-remove]");
    if (q) setQty(q.dataset.qty, (cart[q.dataset.qty] || 0) + Number(q.dataset.d));
    if (r) setQty(r.dataset.remove, 0);
    if (e.target.closest("[data-close-drawer]")) closeDrawer();
  });

  const toggleNav = (open) => {
    $("#navLinks").classList.toggle("open", open);
    $("#menuToggle").setAttribute("aria-expanded", open);
  };
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!modal.hidden) closeCheckout();
    else if (drawer.classList.contains("open")) closeDrawer();
    else if ($("#navLinks").classList.contains("open")) toggleNav(false);
  });
  $("#menuToggle").addEventListener("click", () => toggleNav(!$("#navLinks").classList.contains("open")));
  $$("#navLinks a").forEach((a) => a.addEventListener("click", () => toggleNav(false)));

  const header = $(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 80}ms`; io.observe(el); });
  } else $$(".reveal").forEach((el) => el.classList.add("in"));
}
init();
