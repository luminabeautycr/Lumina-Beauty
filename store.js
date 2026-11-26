/* ============================================================
   LÚMINA Beauty · store.js — Capa de datos local.
   En esta versión estática (GitHub Pages) los datos se guardan
   en localStorage del navegador. Para producción con varias
   computadoras, migrar a una base en la nube (Firebase,
   Supabase o similar); la estructura de `state` ya está lista.
   ============================================================ */

const DB_KEY = "lumina_db_v1";

const DB = {
  state: null,

  load() {
    let raw = null;
    try { raw = localStorage.getItem(DB_KEY); } catch (e) { raw = null; }
    const seed = {
      settings: structuredClone(SEED_SETTINGS),
      admins: structuredClone(SEED_ADMINS),
      services: structuredClone(SEED_SERVICES),
      bookings: [],
      promotions: structuredClone(SEED_PROMOTIONS),
      gallery: [],
      testimonials: [],
      clients: {}
    };
    if (!raw) { this.state = seed; this.save(); return this.state; }
    let stored;
    try { stored = JSON.parse(raw); } catch (e) { stored = {}; }
    // Fusión suave: las llaves semilla que falten se completan.
    this.state = Object.assign(seed, stored);
    this.state.settings = Object.assign(seed.settings, stored.settings || {});
    this.state.settings.hours = Object.assign(seed.settings.hours, (stored.settings || {}).hours || {});
    this.state.settings.contact = Object.assign(seed.settings.contact, (stored.settings || {}).contact || {});
    this.save();
    return this.state;
  },

  save() {
    try { localStorage.setItem(DB_KEY, JSON.stringify(this.state)); }
    catch (e) { console.warn("No se pudo guardar (cuota de localStorage):", e); }
  },

  reset() { localStorage.removeItem(DB_KEY); this.load(); },

  uid(prefix) {
    return (prefix || "id") + "-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  },

  nextRef() {
    const n = (this.state.bookings.length + 1);
    return "LMB-" + String(n).padStart(4, "0");
  },

  get services() { return this.state.services; },
  get bookings() { return this.state.bookings; },
  get promotions() { return this.state.promotions; },
  get gallery() { return this.state.gallery; },
  get testimonials() { return this.state.testimonials; },
  get clients() { return this.state.clients; },
  get settings() { return this.state.settings; }
};

/* ---------- Utilidades de servicio ---------- */
function findService(id) { return DB.services.find(s => s.id === id) || null; }

function activeServices() { return DB.services.filter(s => s.active); }

function servicesByCat(cat) { return activeServices().filter(s => s.cat === cat).sort((a, b) => a.order - b.order); }

function fmtPrice(p) {
  if (p === null || p === undefined || p === "") return '<span class="pending">Precio por cotizar</span>';
  const n = Number(p);
  if (Number.isNaN(n)) return '<span class="pending">Precio por cotizar</span>';
  return "₡ " + n.toLocaleString("es-CR");
}

function totalDuration(serviceIds) {
  return serviceIds.reduce((acc, id) => {
    const s = findService(id);
    return acc + (s ? Number(s.durationMin) || 0 : 0);
  }, 0);
}

/* ---------- Fechas ---------- */
function toISODate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function todayISO() { return toISODate(new Date()); }
const DOW_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
function dowKey(iso) { const [y, m, d] = iso.split("-").map(Number); return DOW_KEYS[new Date(y, m - 1, d).getDay()]; }
function prettyDate(iso) {
  if (!iso) return "—";
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  return dt.toLocaleDateString("es-CR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}
function prettyTime(t) {
  if (!t) return "—";
  const [h, m] = t.split(":").map(Number);
  const dt = new Date(); dt.setHours(h, m);
  return dt.toLocaleTimeString("es-CR", { hour: "numeric", minute: "2-digit" });
}

/* ---------- Clientas ---------- */
function getClient(phone) {
  const key = String(phone || "").trim();
  if (!key) return null;
  if (!DB.clients[key]) DB.clients[key] = { name: "", email: "", stamps: 0, history: [] };
  return DB.clients[key];
}

/* ---------- Autenticación administrativa (dos administradoras) ---------- */
const ADM_SESSION_KEY = "lumina_admin_session";

async function hashPassword(pass) {
  const salt = "lumina-beauty::v1::";
  if (window.crypto && crypto.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(salt + pass));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
  }
  // Respaldo síncrono si no hay SubtleCrypto (navegador antiguo / archivo local).
  let h = 5381;
  const s = salt + pass;
  for (let i = 0; i < s.length; i++) { h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; }
  return "fb" + h.toString(16);
}

async function checkAdmin(user, pass) {
  const found = DB.state.admins.find(a => a.user === user.trim().toLowerCase());
  if (!found) return null;
  const h = await hashPassword(pass);
  if (h === found.passHash) return found;
  return null;
}

function adminSession() { try { return sessionStorage.getItem(ADM_SESSION_KEY); } catch (e) { return null; } }
function setAdminSession(user) { try { sessionStorage.setItem(ADM_SESSION_KEY, user); } catch (e) {} }
function clearAdminSession() { try { sessionStorage.removeItem(ADM_SESSION_KEY); } catch (e) {} }
