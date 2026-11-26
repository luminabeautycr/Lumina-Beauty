/* ============================================================
   LÚMINA Beauty · index.js — Página de Inicio
   ============================================================ */

function renderCatHighlights() {
  const el = document.getElementById("catHighlights");
  if (!el) return;
  el.innerHTML = ["nails", "brows", "lashes"].map(catHighlightHTML).join("");
}

function renderGalPreview() {
  const el = document.getElementById("galPreview");
  const cta = document.getElementById("galPreviewCta");
  if (!el) return;
  const items = DB.gallery.slice(0, 6);
  if (!items.length) {
    el.innerHTML = `
      <div class="gal-empty reveal" style="columns:1;max-width:720px;margin-inline:auto">
        ${icon("image")}
        <h3>Próximamente, nuestros trabajos aquí</h3>
        <p class="muted">Mientras compartimos las primeras fotos de uñas, cejas y pestañas reales, puedes conocer los servicios y reservar con tranquilidad.</p>
        <a class="btn btn--lav btn--sm" href="servicios.html">Ver servicios</a>
      </div>`;
    cta.innerHTML = "";
    return;
  }
  el.innerHTML = items.map(galItemHTML).join("");
  el.querySelectorAll(".gal-item").forEach(item => {
    item.addEventListener("click", () => location.href = "galeria.html");
    item.style.cursor = "pointer";
  });
  cta.innerHTML = `<a class="btn btn--ghost" href="galeria.html">Ver galería completa</a>`;
}

function renderHomePromos() {
  const el = document.getElementById("homePromos");
  if (!el) return;
  const list = DB.promotions.filter(p => promoState(p) === "active").slice(0, 3);
  if (!list.length) {
    el.innerHTML = `
      <div class="gal-empty reveal" style="columns:1;max-width:760px;margin-inline:auto">
        ${icon("tag")}
        <h3>Pronto habrá promociones para ti</h3>
        <p class="muted">Estamos preparando ofertas de temporada y combos especiales. Mientras tanto, puedes agendar tu cita habitual.</p>
        <a class="btn btn--primary btn--sm" href="reservar.html">Reservar cita</a>
      </div>`;
    return;
  }
  el.innerHTML = list.map(promoCardHTML).join("");
}

function renderHomeTestimonials() {
  const el = document.getElementById("homeTestimonials");
  if (!el) return;
  const list = DB.testimonials.filter(t => t.active).slice(0, 3);
  if (!list.length) {
    el.innerHTML = `
      <div class="gal-empty reveal" style="columns:1;max-width:760px;margin-inline:auto">
        ${icon("heart")}
        <h3>Tu experiencia puede estar aquí</h3>
        <p class="muted">Aún no hemos compartido testimonios públicos. Después de tu cita, nos encantaría conocer tu opinión.</p>
      </div>`;
    return;
  }
  el.innerHTML = list.map(testimonialCardHTML).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  renderCatHighlights();
  renderGalPreview();
  renderHomePromos();
  renderHomeTestimonials();
  observeReveals();
});
