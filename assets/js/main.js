/* ==========================================================
   Sabiela Kids Fashion — interactions
   No prices anywhere: this is a showcase, not a shop.
   To add / edit pieces, change the PRODUCTS list below.
   ========================================================== */

const WHATSAPP = "256755587434";

/* tags: bw, dresses, party, boys, baby, shoes + age groups baby / toddler / kids / big */
const PRODUCTS = [
  { name: "Bluebell Unicorn Tulle Dress", cat: "Dresses", age: "Age 2–6y", img: "dress-unicorn", tags: ["dresses", "party", "toddler", "kids"], colours: ["#2f4fa8", "#cfe0ff"], sizes: ["2–3y", "3–4y", "4–5y", "5–6y"], desc: "A navy-to-sky tulle skirt with a sparkly unicorn bodice. Made for birthdays and twirling." },
  { name: "Polka-Dot Shirt Dress", cat: "B&W Collection", age: "Age 3–8y", img: "polka-dot", badge: "B&W", tags: ["bw", "dresses", "kids"], colours: ["#ffffff", "#111111"], sizes: ["3–4y", "4–5y", "5–6y", "6–8y"], desc: "Crisp white with bold black dots. It pairs with denim shorts, sneakers or a party bow." },
  { name: "Scarlet Ruffle Party Dress", cat: "Party", age: "Age 4–10y", img: "red-dress", tags: ["dresses", "party", "kids", "big"], colours: ["#d7261e", "#1b1446"], sizes: ["4–5y", "6–7y", "8–9y", "10y"], desc: "Bell sleeves and a tiered ruffle hem in a show-stopping red. Perfect for celebrations." },
  { name: "Little Gentleman Waistcoat Set", cat: "Boys · Occasion", age: "Age 3–8y", img: "vest-tie", tags: ["boys", "party", "kids"], colours: ["#3a2a3f", "#ffffff"], sizes: ["3–4y", "4–5y", "5–6y", "6–8y"], desc: "Waistcoat, bow tie, shirt and trousers. A full smart look for weddings, church and photo days." },
  { name: "Graphic Tee & Shorts Set", cat: "B&W Collection", age: "Age 2–8y", img: "bw-tee-girl", badge: "B&W", tags: ["bw", "boys", "toddler", "kids"], colours: ["#111111", "#ffffff"], sizes: ["2–3y", "3–4y", "4–5y", "6–8y"], desc: "A bold black tee with white arrow prints and matching shorts. Easy everyday cool." },
  { name: "Sunshine Cotton Dress", cat: "Dresses", age: "Age 1–4y", img: "yellow-dress", tags: ["dresses", "toddler", "baby"], colours: ["#f4b923", "#ff8a1f"], sizes: ["12–18m", "18–24m", "2–3y", "3–4y"], desc: "Breezy yellow cotton with a little button placket. Made for hot Kampala afternoons." },
  { name: "Check Shirt & Black Chinos", cat: "Boys", age: "Age 3–8y", img: "plaid-siblings", tags: ["boys", "kids"], colours: ["#c0392b", "#1b1446", "#111111"], sizes: ["3–4y", "4–5y", "5–6y", "6–8y"], desc: "A red and navy check shirt with smart black chinos. Smart enough for Sunday, comfy enough for play." },
  { name: "Cotton Onesie Gift Set", cat: "Baby", age: "Age 0–12m", img: "onesie", badge: "Gift idea", tags: ["baby"], colours: ["#ffffff", "#f3d5c0"], sizes: ["0–3m", "3–6m", "6–9m", "9–12m"], desc: "Soft white onesie with little extras. Wrapped and ready to gift at baby showers." },
  { name: "Bear Print Onesie Duo", cat: "Baby", age: "Age 0–18m", img: "onesies-pair", tags: ["baby"], colours: ["#ffffff", "#ffc7d9"], sizes: ["0–3m", "3–6m", "6–12m", "12–18m"], desc: "Two soft cotton bodysuits with snap closures. Everyday essentials for little ones." },
  { name: "Bear-Ear Knit Beanie", cat: "Baby", age: "Age 0–24m", img: "baby-hat", tags: ["baby"], colours: ["#9aa0a8", "#f5efe6"], sizes: ["0–6m", "6–12m", "12–24m"], desc: "A cosy knitted hat with tiny bear ears for chilly mornings and the walk home from clinic." },
  { name: "Breton Stripe Tee & Shorts", cat: "Boys", age: "Age 1–4y", img: "stripe-boy", tags: ["boys", "toddler", "bw"], colours: ["#ffffff", "#1b1446", "#0f7a6e"], sizes: ["12–18m", "18–24m", "2–3y", "3–4y"], desc: "A classic stripe tee with teal shorts. The go-to toddler outfit." },
  { name: "Navy Print Short-Sleeve Shirt", cat: "Boys", age: "Age 3–8y", img: "graffiti-boy", tags: ["boys", "kids"], colours: ["#1b2a5b", "#c8a978"], sizes: ["3–4y", "4–5y", "5–6y", "6–8y"], desc: "A navy shirt with a tiny print and khaki shorts. Smart-casual for outings." },
  { name: "Classic Knit School Sweater", cat: "Big kids", age: "Age 7–12y", img: "blue-sweater-boy", tags: ["boys", "big"], colours: ["#1f4fd1", "#1b1446"], sizes: ["7–8y", "9–10y", "11–12y"], desc: "A warm royal blue sweater that layers over school shirts for cold mornings." },
  { name: "Black & White Canvas Sneakers", cat: "Shoes", age: "Sizes 24–35", img: "shoes-bw", badge: "B&W", tags: ["shoes", "bw", "kids", "big"], colours: ["#111111", "#ffffff"], sizes: ["EU 24–27", "EU 28–31", "EU 32–35"], desc: "Low-top canvas sneakers that go with every outfit in the B&W Collection." },
  { name: "Starry Night Tulle Dress", cat: "Party", age: "Age 2–6y", img: "starry-dress", badge: "New", tags: ["dresses", "party", "toddler", "kids"], colours: ["#2a3b8f", "#e9eefc"], sizes: ["2–3y", "3–4y", "4–5y", "5–6y"], desc: "Long sleeves, a star-printed bodice and an ombré tulle skirt that catches the light." },
  { name: "Charm Clogs", cat: "Shoes", age: "Sizes 22–34", img: "pink-clogs", tags: ["shoes", "toddler", "kids"], colours: ["#c45ac8", "#ff9fd0", "#1e88f5"], sizes: ["EU 22–25", "EU 26–29", "EU 30–34"], desc: "Lightweight clogs with fun charms. Splash-friendly and easy to slip on." },
  { name: "Mary Jane Party Shoes", cat: "Shoes · Party", age: "Sizes 22–32", img: "gold-shoes", tags: ["shoes", "party", "kids"], colours: ["#d9b46a", "#ffffff"], sizes: ["EU 22–25", "EU 26–29", "EU 30–32"], desc: "Shimmering Mary Janes to finish off any party dress." },
  { name: "Orange Strap Shoes", cat: "Shoes", age: "Sizes 22–30", img: "orange-shoes", tags: ["shoes", "toddler", "kids"], colours: ["#ff6a1f", "#ffffff"], sizes: ["EU 22–25", "EU 26–28", "EU 29–30"], desc: "Bright orange buckle shoes. Pair them with white socks for a sweet, classic look." },
  { name: "Teddy Fleece Jacket", cat: "Outerwear", age: "Age 2–8y", img: "fleece-jackets", tags: ["toddler", "kids", "boys"], colours: ["#f2e6d6", "#c97b5a"], sizes: ["2–3y", "3–4y", "4–6y", "6–8y"], desc: "A fluffy fleece jacket with playful prints for rainy-season mornings." },
  { name: "Lace Garden Tutu Dress", cat: "Party", age: "Age 2–6y", img: "white-dress-headband", tags: ["dresses", "party", "toddler", "kids"], colours: ["#f3efff", "#ffffff"], sizes: ["2–3y", "3–4y", "4–5y", "5–6y"], desc: "Lace bodice, full tulle skirt and a flower-crown look. Flower-girl ready." },
  { name: "Ankara Print Pinafore", cat: "Dresses", age: "Age 3–8y", img: "colorful-dress", tags: ["dresses", "kids"], colours: ["#2fa84f", "#f4d03f", "#1e88f5"], sizes: ["3–4y", "4–5y", "5–6y", "6–8y"], desc: "Bright African print in a playful pinafore cut. Bold, joyful and proudly ours." },
  { name: "Floral Sundress & Straw Hat", cat: "Dresses", age: "Age 2–6y", img: "sun-hat", tags: ["dresses", "toddler", "kids"], colours: ["#ffffff", "#3c8d5a", "#e85d75"], sizes: ["2–3y", "3–4y", "4–5y", "5–6y"], desc: "A light printed sundress with a matching straw hat for sunny days out." },
  { name: "Cream Ruffle Collar Dress", cat: "Party", age: "Age 1–5y", img: "pink-dress-wall", tags: ["dresses", "party", "toddler", "baby"], colours: ["#f6efe6", "#ffd9e6"], sizes: ["12–24m", "2–3y", "3–4y", "4–5y"], desc: "A soft cream dress with puff sleeves and a ruffle collar for dedications and photo days." },
  { name: "Cream Jacket & Stripe Tee", cat: "Boys", age: "Age 2–6y", img: "stylish-boy", tags: ["boys", "toddler", "kids"], colours: ["#efe3cf", "#c27b54"], sizes: ["2–3y", "3–4y", "4–5y", "5–6y"], desc: "A layered look: cream jacket over a soft stripe tee with comfy trousers." },
];

const FILTER_LABELS = {
  all: "everything", bw: "the B&W Collection", dresses: "dresses", party: "party pieces", boys: "boys' looks",
  baby: "baby 0–24m", shoes: "shoes", toddler: "toddlers 2–4y", kids: "kids 4–8y", big: "big kids 8–12y",
};

const PAGE = 12; // divisible by 2, 3 and 4 so grid rows stay full
let currentFilter = "all";
let visibleCount = PAGE;

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const waLink = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// official WhatsApp glyph, defined once in the SVG sprite in index.html
const WA_ICON = '<svg aria-hidden="true"><use href="#i-whatsapp"/></svg>';

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- collection ---------- */
function productCard(p, i) {
  const badgeClass = p.badge === "B&W" ? "product__badge--bw" : p.badge === "New" ? "product__badge--new" : "";
  const msg = `Hello Sabiela Kids Fashion! I'm interested in the ${p.name}. Is it available?`;
  return `
    <article class="product" style="animation-delay:${(i % PAGE) * 45}ms">
      <button class="product__media" data-index="${PRODUCTS.indexOf(p)}" aria-label="Quick look: ${escapeHtml(p.name)}">
        ${p.badge ? `<span class="product__badge ${badgeClass}">${escapeHtml(p.badge)}</span>` : ""}
        <img src="assets/img/photos/${p.img}.jpg" alt="${escapeHtml(p.name)}" loading="lazy">
        <span class="product__quick">Quick look</span>
      </button>
      <div class="product__body">
        <p class="product__meta">${escapeHtml(p.cat)} · ${escapeHtml(p.age)}</p>
        <h3 class="product__name">${escapeHtml(p.name)}</h3>
        <div class="sizes">${p.sizes.slice(0, 4).map((s) => `<span class="size">${s}</span>`).join("")}</div>
        <div class="product__row">
          <div class="swatches" aria-label="Colours">${p.colours.map((c) => `<span class="swatch" style="--c:${c}"></span>`).join("")}</div>
          <a class="product__ask" href="${waLink(msg)}" target="_blank" rel="noopener">${WA_ICON}Ask</a>
        </div>
      </div>
    </article>`;
}

function renderGrid() {
  const grid = $("#productGrid");
  const list = currentFilter === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.tags.includes(currentFilter));
  grid.innerHTML = list.slice(0, visibleCount).map(productCard).join("");
  $("#showMore").parentElement.hidden = list.length <= visibleCount;
  $("#collectionStatus").textContent =
    currentFilter === "all" ? `Showing ${Math.min(visibleCount, list.length)} of ${list.length} pieces`
    : `${list.length} piece${list.length === 1 ? "" : "s"} in ${FILTER_LABELS[currentFilter] || currentFilter}`;
}

function setFilter(filter, scroll = false) {
  currentFilter = filter;
  visibleCount = PAGE;
  $$("#chips .chip").forEach((c) => c.classList.toggle("is-active", c.dataset.filter === filter));
  renderGrid();
  if (scroll) $("#collection").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}

$("#chips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (chip) setFilter(chip.dataset.filter);
});
$("#showMore").addEventListener("click", () => { visibleCount += PAGE; renderGrid(); });

// age circles + occasion tiles filter and jump to the collection
$$(".age, .moment").forEach((el) => el.addEventListener("click", () => setFilter(el.dataset.filter, true)));
// links like "B&W New" in nav / footer
$$("[data-filter-link]").forEach((a) => a.addEventListener("click", () => setFilter(a.dataset.filterLink)));

/* ---------- quick view dialog ---------- */
const qv = $("#quickView");
$("#productGrid").addEventListener("click", (e) => {
  const btn = e.target.closest(".product__media");
  if (!btn) return;
  const p = PRODUCTS[+btn.dataset.index];
  $("#qvImg").src = `assets/img/photos/${p.img}.jpg`;
  $("#qvImg").alt = p.name;
  $("#qvMeta").textContent = `${p.cat} · ${p.age}`;
  $("#qvTitle").textContent = p.name;
  $("#qvDesc").textContent = p.desc;
  $("#qvColours").innerHTML = p.colours.map((c) => `<span class="swatch" style="--c:${c}"></span>`).join("");
  $("#qvSizes").innerHTML = p.sizes.map((s) => `<span class="size">${s}</span>`).join("");
  $("#qvWhatsApp").innerHTML = `${WA_ICON} Ask on WhatsApp`;
  $("#qvWhatsApp").href = waLink(`Hello Sabiela Kids Fashion! I'm interested in the ${p.name}. Which sizes and colours do you have?`);
  qv.showModal();
});
$("#qvClose").addEventListener("click", () => qv.close());
qv.addEventListener("click", (e) => { if (e.target === qv) qv.close(); });

/* ---------- mobile menu ---------- */
const header = $(".header");
const toggle = $("#menuToggle");
const nav = $("#nav");
const backdrop = $("#navBackdrop");
const mobileNav = window.matchMedia("(max-width: 1023px)");
let menuOpen = false;

const focusables = () => [toggle, ...$$("a[href], button:not([disabled])", nav)];

function setMenu(open, { restoreFocus = true } = {}) {
  if (open === menuOpen) return;
  menuOpen = open;
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  nav.classList.toggle("is-open", open);
  document.documentElement.classList.toggle("nav-open", open);

  if (open) {
    // the panel fills whatever is left below the header (the top bar may still be on screen)
    nav.style.setProperty("--nav-max", `${window.innerHeight - header.getBoundingClientRect().bottom}px`);
    backdrop.hidden = false;
    requestAnimationFrame(() => backdrop.classList.add("is-visible"));
    nav.focus({ preventScroll: true }); // Tab then moves to the first link; no stray focus ring on tap
  } else {
    backdrop.classList.remove("is-visible");
    setTimeout(() => { if (!menuOpen) backdrop.hidden = true; }, reduceMotion ? 0 : 250);
    if (restoreFocus) toggle.focus({ preventScroll: true });
  }
}

toggle.addEventListener("click", () => setMenu(!menuOpen));
backdrop.addEventListener("click", () => setMenu(false, { restoreFocus: false }));

// links: close the menu first, then scroll (scrolling is locked while it is open)
nav.addEventListener("click", (e) => {
  const link = e.target.closest("a");
  if (!link || !menuOpen) return;
  const hash = link.getAttribute("href");
  if (!hash.startsWith("#")) { setMenu(false, { restoreFocus: false }); return; }
  e.preventDefault();
  setMenu(false, { restoreFocus: false });
  const target = document.querySelector(hash);
  if (target) {
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    history.pushState(null, "", hash);
  }
});

document.addEventListener("keydown", (e) => {
  if (!menuOpen) return;
  if (e.key === "Escape") { setMenu(false); return; }
  if (e.key === "Tab") {             // keep keyboard focus inside the open menu
    const items = focusables();
    const first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

// leaving the mobile layout (rotate / resize) closes the menu
mobileNav.addEventListener("change", (e) => { if (!e.matches) setMenu(false, { restoreFocus: false }); });

/* ---------- current-section highlight in the nav ---------- */
const navLinks = $$(".nav__link");
const sections = navLinks.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const spy = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    navLinks.forEach((a) => {
      if (a.getAttribute("href") === `#${en.target.id}`) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((sec) => spy.observe(sec));
const clearSpy = () => { if (window.scrollY < 300) navLinks.forEach((a) => a.removeAttribute("aria-current")); };

/* ---------- header shadow ---------- */
const onScrollHeader = () => { header.classList.toggle("is-scrolled", window.scrollY > 10); clearSpy(); };

/* ---------- hero word swap ---------- */
const words = ["kid", "girl", "boy", "baby", "kid"];
let wi = 0;
const swapEl = $("#wordSwap");
if (!reduceMotion) {
  setInterval(() => {
    swapEl.classList.add("is-out");
    setTimeout(() => {
      wi = (wi + 1) % words.length;
      swapEl.textContent = words[wi];
      swapEl.classList.remove("is-out");
    }, 300);
  }, 2600);
}

/* ---------- scroll-driven style swap ---------- */
const SWAP_STAGES = [["SUNDAY", "BEST"], ["PLAY", "READY"], ["PARTY", "PERFECT"]];
const swapSection = $("#swap");
const swapCards = $$("#swapCards .swap__card");
const swapDots = $$(".swap__dots i");
let swapStage = 0;

function setSwapStage(n) {
  if (n === swapStage) return;
  swapStage = n;
  const L = $("#swapLeft"), R = $("#swapRight");
  [L, R].forEach((w) => w.classList.add("is-out"));
  setTimeout(() => {
    L.textContent = SWAP_STAGES[n][0];
    R.textContent = SWAP_STAGES[n][1];
    [L, R].forEach((w) => w.classList.remove("is-out"));
  }, 220);
  swapCards.forEach((c, i) => {
    c.classList.toggle("is-active", i === n);
    c.classList.toggle("is-past", i < n);
  });
  swapDots.forEach((d, i) => d.classList.toggle("is-active", i === n));
}

function onScrollSwap() {
  const r = swapSection.getBoundingClientRect();
  const total = swapSection.offsetHeight - window.innerHeight;
  const progress = Math.min(Math.max(-r.top / total, 0), 0.999);
  setSwapStage(Math.floor(progress * SWAP_STAGES.length));
}

let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { onScrollHeader(); onScrollSwap(); ticking = false; });
}, { passive: true });

/* ---------- reveal on scroll ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => io.observe(el));

/* ---------- map: drop the loading label once Google's frame has loaded ---------- */
const mapFrame = $(".visit__map iframe");
if (mapFrame) mapFrame.addEventListener("load", () => mapFrame.parentElement.classList.add("is-loaded"), { once: true });

/* ---------- init ---------- */
$("#year").textContent = new Date().getFullYear();
renderGrid();
onScrollHeader();
