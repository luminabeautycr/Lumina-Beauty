/* ============================================================
   LÚMINA Beauty · promociones.js · Campañas por temporada
   ============================================================ */

let promoFilter = "all";

const PROMO_FILTERS = [["all", "Todas"]].concat(
  Object.entries(SEASON_LABELS).map(([k, v]) => [k, v])
);

function renderPromoChips() {
  const el = document.getElementById("promoChips");
  el.innerHTML = PROMO_FILTERS.map(([key, label]) =>
    `<button class="chip ${key === promoFilter ? "active" : ""}" data-f="${key}">${label}</button>`
  ).join("");
  el.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => {
    promoFilter = b.dataset.f; renderPromoChips(); renderPromos();
  }));
}

function activePromos() {
  return DB.promotions.filter(p => p.active && (promoFilter === "all" || p.season === promoFilter));
}

function renderPromos() {
  const grid = document.getElementById("promoGrid");
  const list = activePromos();
  if (!list.length) {
    grid.innerHTML = `
      <div class="gal-empty reveal" style="columns:1;grid-column:1/-1">
        ${icon("gift")}
        <h3>No hay promociones vigentes en este momento</h3>
        <p class="muted">Preparamos campañas para <strong>Navidad, San Valentín, Día de la Madre, graduaciones</strong> y combos especiales. Al reservar tu cita habitual, estás al tanto de los primeros lanzamientos.</p>
        <a class="btn btn--primary btn--sm" href="reservar.html">Quiero reservar</a>
      </div>`;
    return;
  }
  grid.innerHTML = list.map(promoCardHTML).join("");
  observeReveals();
}

document.addEventListener("DOMContentLoaded", () => {
  renderPromoChips();
  renderPromos();
});
