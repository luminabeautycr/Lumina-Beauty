/* ============================================================
   LÚMINA Beauty · galeria.js — Filtros, cuadrícula y lightbox.
   Las fotografías reales se cargan desde el panel privado.
   ============================================================ */

let galFilter = "all";

const GAL_FILTERS = [
  ["all", "Todo"],
  ["nails", "Uñas"],
  ["brows", "Cejas"],
  ["lashes", "Pestañas"]
];

function renderChips() {
  const el = document.getElementById("galChips");
  el.innerHTML = GAL_FILTERS.map(([key, label]) =>
    `<button class="chip ${key === galFilter ? "active" : ""}" data-filter="${key}">${label}</button>`
  ).join("");
  el.querySelectorAll(".chip").forEach(btn => {
    btn.addEventListener("click", () => {
      galFilter = btn.dataset.filter;
      renderChips();
      renderGrid();
    });
  });
}

function filteredGallery() {
  const list = [...DB.gallery].sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  return galFilter === "all" ? list : list.filter(g => g.cat === galFilter);
}

function renderGrid() {
  const grid = document.getElementById("galGrid");
  const empty = document.getElementById("galEmpty");
  const list = filteredGallery();

  if (!list.length) {
    grid.innerHTML = "";
    empty.classList.remove("hidden");
    empty.innerHTML = `
      <div class="gal-empty">
        ${icon("image")}
        <h3>Aún no hay fotos publicadas en esta categoría</h3>
        <p class="muted">La administradora sube aquí los trabajos reales terminados. El espacio está listo para mostrar uñas, cejas y pestañas con detalle.</p>
        <a class="btn btn--primary btn--sm" href="reservar.html">Agenda tu cita y sé parte de la galería</a>
      </div>`;
    return;
  }
  empty.classList.add("hidden");
  empty.innerHTML = "";
  grid.innerHTML = list.map(g => galItemHTML(g, list.indexOf(g))).join("");
  grid.querySelectorAll(".gal-item").forEach(item => {
    item.addEventListener("click", () => openLightbox(list[Number(item.dataset.idx)]));
  });
  observeReveals();
}

/* ---------- Lightbox ---------- */
function openLightbox(g) {
  const lb = document.getElementById("lightbox");
  document.getElementById("lbImg").src = g.src;
  document.getElementById("lbImg").alt = g.caption || "Trabajo LÚMINA";
  document.getElementById("lbCap").textContent = (g.caption || "") + (g.cat ? " · " + (CATEGORIES[g.cat]?.tag || "") : "");
  lb.classList.add("open");
  document.body.style.overflow = "hidden";
}
function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflow = "";
}

document.addEventListener("DOMContentLoaded", () => {
  renderChips();
  renderGrid();
  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  const lb = document.getElementById("lightbox");
  lb.addEventListener("click", e => { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });
});
