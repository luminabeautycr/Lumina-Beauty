/* ============================================================
   LÚMINA Beauty · ui.js — Carcasa compartida: encabezado,
   pie, menú móvil, iconos, avisos y utilidades visuales.
   ============================================================ */

DB.load();

/* ---------- Iconografía SVG (trazo fino coherente) ---------- */
const IC = {
  sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.7 4.8L18.5 9.5l-4.8 1.7L12 16l-1.7-4.8L5.5 9.5l4.8-1.7L12 3z"/><path d="M19 14l.9 2.6 2.6.9-2.6.9-.9 2.6-.9-2.6-2.6-.9 2.6-.9.9-2.6z"/></svg>',
  mapPin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.1-7-11a7 7 0 1 1 14 0c0 4.9-7 11-7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l1.5 4.5L8.2 10a12 12 0 0 0 5.8 5.8l1.5-2.3L20 15v4a1.6 1.6 0 0 1-1.7 1.6C10.4 19.7 4.3 13.6 3.4 5.7A1.6 1.6 0 0 1 5 4z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 8h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5v2.5H8v3h2.5V21h3v-7H16l.5-3h-3V8.8c0-.4.3-.8.5-.8z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.4 2.2 1.8 3.7 4 3.9v2.8c-1.5.1-2.9-.3-4-1.1v5.9a5.9 5.9 0 1 1-5.9-5.9c.3 0 .6 0 .9.1v3a3 3 0 1 0 2 2.8V3h3z"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.7 5.6 6.1.8-4.5 4.3 1.1 6-5.4-2.9L6.6 19.5l1.1-6L3.2 9.2l6.1-.8L12 2.8z"/></svg>',
  starOutline: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 3.2l2.6 5.3 5.8.8-4.2 4 1 5.7-5.2-2.8-5.2 2.8 1-5.7-4.2-4 5.8-.8L12 3.2z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l5 5L19.5 7"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5.5L15.5 12 9 18.5"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 9.5h16M8 3.5v3M16 3.5v3"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7a2.5 2.5 0 0 1 2.5-2.5H18v13H6.5A2.5 2.5 0 0 1 4 15z"/><path d="M18 10h2.5v5H18"/><circle cx="15.5" cy="12.5" r="1.1" fill="currentColor" stroke="none"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="9" cy="8" r="3.4"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><path d="M16 5.2a3.4 3.4 0 0 1 0 6.3M17.5 14.4a5.5 5.5 0 0 1 3 5.1"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="15" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4.5 17.5l4.5-4.5 3.5 3.5 3-3 4 4"/></svg>',
  gift: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="9" width="16" height="11" rx="2"/><path d="M12 9v11M4 13h16M12 9S9 9.5 7.8 7.6C6.8 6 8 4.5 9.6 5c1.2.4 2.4 2.6 2.4 4zM12 9s3 .5 4.2-1.4C17.2 6 16 4.5 14.4 5c-1.2.4-2.4 2.6-2.4 4z"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><rect x="5.5" y="10.5" width="13" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/></svg>',
  logout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4H7.5A1.5 1.5 0 0 0 6 5.5v13A1.5 1.5 0 0 0 7.5 20H14"/><path d="M16 8.5L19.5 12 16 15.5M9.5 12H19"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15.5 5.5l3 3L8 19H5v-3L15.5 5.5z"/><path d="M13.5 7.5l3 3"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M5 7h14M10 7V5h4v2M8 7l.7 12h6.6L16 7M10.5 11v5M13.5 11v5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  eyeOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 4l16 16M9.9 6.2A10.6 10.6 0 0 1 12 5.8c6 0 9.5 6.2 9.5 6.2a17 17 0 0 1-3 3.6M6.3 8.4A16.6 16.6 0 0 0 2.5 12S6 18.2 12 18.2c1.3 0 2.5-.3 3.6-.8"/><path d="M9.8 9.9a3 3 0 0 0 4.2 4.2"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10.5L12 4l8 6.5M6.5 9.5V20h11V9.5"/><path d="M10 20v-5h4v5"/></svg>',
  car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11M4.5 11h15a1 1 0 0 1 1 1v5h-2M3.5 17v-5a1 1 0 0 1 1-1h-1"/><circle cx="7.5" cy="17" r="1.7"/><circle cx="16.5" cy="17" r="1.7"/><path d="M9.2 17h5.6"/></svg>',
  scissors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="6.5" cy="7" r="2.5"/><circle cx="6.5" cy="17" r="2.5"/><path d="M8.4 8.8L20 18M8.4 15.2L20 6"/></svg>',
  hand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 11.5V6a1.2 1.2 0 0 1 2.4 0v4.5M10.4 10V4.8a1.2 1.2 0 0 1 2.4 0V10M12.8 10.4V6a1.2 1.2 0 0 1 2.4 0v6M15.2 11.5V8a1.2 1.2 0 0 1 2.4 0v6.5c0 3-2.2 5.5-5.4 5.5h-.9c-2.4 0-3.9-1.1-5.2-3l-1.6-2.6c-.5-.8-.2-1.7.6-2.1.6-.3 1.4-.2 1.9.4l1 1.3"/></svg>',
  lash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M2.5 12S6 6.8 12 6.8 21.5 12 21.5 12 18 17.2 12 17.2 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.6"/><path d="M5.5 8.5 4.6 6.8M9 6.6 8.6 4.8M14.8 6.6l.4-1.8M18.5 8.5l.9-1.7"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.5S4.5 15.8 4.5 10.3A4.2 4.2 0 0 1 12 7.4a4.2 4.2 0 0 1 7.5 2.9c0 5.5-7.5 10.2-7.5 10.2z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 2.8v5.4c0 4.6-3 8.2-7 9.8-4-1.6-7-5.2-7-9.8V5.8L12 3z"/><path d="M9 12l2.2 2.2L15.5 10"/></svg>',
  stamp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v4l2 3H7l2-3V3z"/><path d="M5 14h14v4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-4z"/><path d="M5 18h14"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 11.5V4.5h7l9 9-7 7-9-9z"/><circle cx="8" cy="9" r="1.4" fill="currentColor" stroke="none"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 20V4M4 20h16M8 16v-5M12.5 16V8M17 16v-8"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8"/></svg>'
};

function icon(name, cls) {
  const svg = IC[name] || IC.sparkles;
  return cls ? svg.replace("<svg", `<svg class="${cls}"`) : svg;
}

/* ---------- Datos de navegación ---------- */
const NAV_LINKS = [
  { href: "index.html", label: "Inicio" },
  { href: "servicios.html", label: "Servicios" },
  { href: "galeria.html", label: "Galería" },
  { href: "promociones.html", label: "Promociones" },
  { href: "club.html", label: "Club LÚMINA" },
  { href: "contacto.html", label: "Contacto" }
];

function currentPage() {
  const p = location.pathname.split("/").pop() || "index.html";
  return p;
}

/* ---------- Marca (SVG monograma) ---------- */
function brandMarkSVG() {
  return `<svg class="brand-mark" viewBox="0 0 48 48" aria-hidden="true">
    <defs>
      <linearGradient id="bm" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#C8A271"/><stop offset=".55" stop-color="#C3A9D8"/><stop offset="1" stop-color="#E3AEBD"/>
      </linearGradient>
    </defs>
    <path d="M24 3c6.5 0 13 2.4 16.5 7.2C44 15.6 44 22.6 41 28c-3.3 5.9-9.8 9.6-17 9.6S10.3 33.9 7 28C4 22.6 4 15.6 7.5 10.2 11 5.4 17.5 3 24 3z" fill="none" stroke="url(#bm)" stroke-width="2.2"/>
    <text x="24" y="30.5" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="22" font-weight="700" fill="#7E5C9E">L</text>
  </svg>`;
}

/* ---------- Render de encabezado ---------- */
function renderHeader() {
  const page = currentPage();
  const header = document.getElementById("site-header");
  if (!header) return;
  const nav = NAV_LINKS.map(l =>
    `<li><a href="${l.href}" class="${page === l.href ? "active" : ""}">${l.label}</a></li>`
  ).join("");
  header.innerHTML = `
  <div class="container header-inner">
    <a class="brand" href="index.html" aria-label="LÚMINA Beauty · Inicio">
      ${brandMarkSVG()}
      <span class="brand-text">
        <span class="brand-name">LÚMINA <em>Beauty</em></span>
        <span class="brand-sub">Belleza · Estilo · Actitud</span>
      </span>
    </a>
    <nav class="main-nav" aria-label="Navegación principal"><ul>${nav}</ul></nav>
    <div class="header-cta">
      <a class="btn btn--primary btn--sm" href="reservar.html">${icon("calendar")} Reservar cita</a>
      <button class="nav-toggle" id="navToggle" aria-label="Abrir menú" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
    </div>
  </div>`;

  const menu = document.createElement("div");
  menu.className = "mobile-menu";
  menu.id = "mobileMenu";
  menu.innerHTML = `
    <ul>${NAV_LINKS.map(l => `<li><a href="${l.href}" class="${page === l.href ? "active" : ""}">${l.label}</a></li>`).join("")}</ul>
    <a class="btn btn--primary btn--block" href="reservar.html">${icon("calendar")} Reservar cita</a>
    <p class="menu-meta">Atención en casa y a domicilio · Alajuelita, San José, Costa Rica</p>`;
  document.body.appendChild(menu);

  const toggle = document.getElementById("navToggle");
  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
}

/* ---------- Render de pie ---------- */
function renderFooter() {
  const footer = document.getElementById("site-footer");
  if (!footer) return;
  const c = DB.settings.contact;
  const social = [
    c.instagram ? { icon: "instagram", href: c.instagram, label: "Instagram" } : null,
    c.facebook ? { icon: "facebook", href: c.facebook, label: "Facebook" } : null,
    c.tiktok ? { icon: "tiktok", href: c.tiktok, label: "TikTok" } : null
  ].filter(Boolean);
  const socialHTML = social.length
    ? `<div class="footer-social">${social.map(s => `<a href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}">${icon(s.icon)}</a>`).join("")}</div>`
    : "";

  const year = new Date().getFullYear();
  footer.innerHTML = `
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="brand" style="margin-bottom:.9rem">
          ${brandMarkSVG()}
          <span class="brand-text"><span class="brand-name">LÚMINA <em>Beauty</em></span><span class="brand-sub">Belleza · Estilo · Actitud</span></span>
        </div>
        <p>Uñas, cejas y pestañas con atención en casa y a domicilio. Un espacio cercano, creativo y elegante para tu rutina de belleza.</p>
        ${socialHTML}
      </div>
      <div>
        <h4>Navegación</h4>
        ${NAV_LINKS.map(l => `<a href="${l.href}">${l.label}</a>`).join("")}
        <a href="reservar.html">Reservar cita</a>
      </div>
      <div>
        <h4>Servicios</h4>
        <a href="servicios.html#nails">LÚMINA Nails</a>
        <a href="servicios.html#brows">LÚMINA Brows</a>
        <a href="servicios.html#lashes">LÚMINA Lashes</a>
        <a href="club.html">Club LÚMINA</a>
      </div>
      <div>
        <h4>Contacto</h4>
        <a>${icon("mapPin")} ${DB.settings.address}</a>
        <a href="contacto.html">${icon("clock")} Ver horarios de atención</a>
        <a href="reservar.html">${icon("calendar")} Agendar una cita</a>
        <a href="admin.html" style="opacity:.75;font-size:.82rem">${icon("lock")} Acceso administración</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${year} LÚMINA Beauty · Belleza, estilo y actitud</span>
      <span>Alajuelita, San José, Costa Rica</span>
    </div>
  </div>`;
}

/* ---------- Avisos (toast) ---------- */
function toast(msg, type) {
  let wrap = document.querySelector(".toast-wrap");
  if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
  const el = document.createElement("div");
  el.className = "toast " + (type || "ok");
  el.innerHTML = `${icon(type === "err" ? "x" : "check")}<span>${msg}</span>`;
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = "0"; el.style.transition = "opacity .3s"; setTimeout(() => el.remove(), 320); }, 3400);
}

/* ---------- Animaciones de aparición ---------- */
let revealObserver = null;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("in"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); revealObserver.unobserve(e.target); } });
    }, { threshold: .12 });
  }
  document.querySelectorAll(".reveal:not(.in)").forEach(el => revealObserver.observe(el));
}

/* ---------- Inicialización común ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();
  observeReveals();
});
