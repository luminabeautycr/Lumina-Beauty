/* ============================================================
   LÚMINA Beauty · servicios.js — Catálogo público por categoría
   ============================================================ */

const CAT_META = {
  nails:  { label: "LÚMINA NAILS",  icon: "hand", sub: "Manos y pies con acabados cuidados: gel, clásico, press on y diseños a medida." },
  brows:  { label: "LÚMINA BROWS",  icon: "eye",  sub: "Cejas definidas con técnica de navajilla, diseño personalizado y tinte natural." },
  lashes: { label: "LÚMINA LASHES", icon: "lash", sub: "Miradas expresivas con extensiones, pestañas de punto, limpieza y retiro profesional." }
};

function serviceCardHTML(s) {
  return `
  <article class="svc-card reveal">
    <div class="svc-top">
      <span class="svc-icon ${s.cat}">${icon(CAT_META[s.cat].icon)}</span>
    </div>
    <h3>${s.name}</h3>
    <p class="desc">${s.desc}</p>
    <div class="svc-foot">
      <span class="price">${fmtPrice(s.price)}</span>
      <a class="btn btn--lav btn--sm" href="reservar.html?services=${encodeURIComponent(s.id)}">Reservar</a>
    </div>
  </article>`;
}

function renderServiceBlocks() {
  const wrap = document.getElementById("svcBlocks");
  if (!wrap) return;
  wrap.innerHTML = ["nails", "brows", "lashes"].map(cat => {
    const meta = CAT_META[cat];
    const list = servicesByCat(cat);
    return `
    <div class="cat-block" id="${cat}">
      <div class="cat-block-head">
        <h2>${meta.label}</h2>
        <span class="count">${list.length} servicios</span>
      </div>
      <p class="muted" style="margin:-.4rem 0 1.4rem;font-size:.94rem">${meta.sub}</p>
      <div class="svc-grid">${list.map(serviceCardHTML).join("")}</div>
    </div>`;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderServiceBlocks();
  observeReveals();
});
