/* ============================================================
   LÚMINA Beauty · render.js — Componentes de tarjeta
   reutilizados entre páginas públicas.
   ============================================================ */

function starsHTML(n) {
  let h = "";
  for (let i = 1; i <= 5; i++) h += icon(i <= n ? "star" : "starOutline");
  return `<span class="tst-stars">${h}</span>`;
}

function promoState(p) {
  const today = todayISO();
  if (!p.active) return "draft";
  if (p.validTo && p.validTo < today) return "expired";
  if (p.validFrom && p.validFrom > today) return "soon";
  return "active";
}

function badgeFor(state, season) {
  const seasonLabel = SEASON_LABELS[season] || "Promoción";
  const seasonBadge = `<span class="badge badge--season">${seasonLabel}</span>`;
  let sBadge = "";
  if (state === "active") sBadge = `<span class="badge badge--active">Vigente</span>`;
  else if (state === "soon") sBadge = `<span class="badge badge--soon">Próximamente</span>`;
  else if (state === "expired") sBadge = `<span class="badge badge--expired">Finalizada</span>`;
  return seasonBadge + sBadge;
}

function dateRangeText(p) {
  if (!p.validFrom && !p.validTo) return "Vigencia a definir";
  const f = p.validFrom ? new Date(p.validFrom + "T12:00").toLocaleDateString("es-CR", { day: "numeric", month: "short" }) : "";
  const t = p.validTo ? new Date(p.validTo + "T12:00").toLocaleDateString("es-CR", { day: "numeric", month: "short", year: "numeric" }) : "";
  return f && t ? `Del ${f} al ${t}` : (t ? `Hasta el ${t}` : `Desde el ${f}`);
}

function promoCardHTML(p) {
  const state = promoState(p);
  const media = p.image
    ? `<img src="${p.image}" alt="${p.title}">`
    : icon("gift");
  return `
  <article class="promo-card reveal">
    <div class="promo-media season-${p.season || "general"}">${media}</div>
    <div class="promo-body">
      <div class="promo-badges">${badgeFor(state, p.season)}</div>
      <h3>${p.title}</h3>
      <p>${p.desc || ""}</p>
      ${p.conditions ? `<div class="promo-cond"><strong>Condiciones:</strong> ${p.conditions}</div>` : ""}
      <div class="promo-valid">${icon("calendar")} ${dateRangeText(p)}</div>
      ${state === "active" ? '<a class="btn btn--rose btn--sm" href="reservar.html" style="margin-top:.4rem">Quiero aprovecharla</a>' : ""}
    </div>
  </article>`;
}

function testimonialCardHTML(t) {
  const initials = (t.name || "C").trim().charAt(0).toUpperCase();
  return `
  <article class="tst-card reveal">
    ${starsHTML(t.rating || 5)}
    <p class="tst-quote">“${t.text}”</p>
    <div class="tst-who">
      <span class="tst-avatar">${initials}</span>
      <span><strong>${t.name || "Clienta LÚMINA"}</strong><small>${t.service || "Belleza LÚMINA"}</small></span>
    </div>
  </article>`;
}

function galItemHTML(g, idx) {
  return `
  <figure class="gal-item reveal" data-cat="${g.cat}" data-idx="${idx}">
    <img src="${g.src}" alt="${g.caption || "Trabajo LÚMINA"}" loading="lazy">
    <figcaption class="caption">${g.caption || CATEGORIES[g.cat]?.tag || "LÚMINA Beauty"}</figcaption>
  </figure>`;
}

/* Tarjeta de categoría del home */
function catHighlightHTML(key) {
  const c = CATEGORIES[key];
  const count = servicesByCat(key).length;
  return `
  <a class="cat-card reveal" href="servicios.html#${key}">
    <div class="media"><img src="${c.img}" alt="${c.label}" loading="lazy"></div>
    <div class="body">
      <span class="kicker">${c.label}</span>
      <h3>${c.tag}</h3>
      <p>Explora las técnicas de ${c.tag.toLowerCase()} con servicio personalizado y atención en casa o a domicilio.</p>
      <span class="link">Ver ${count} servicios ${icon("chev")}</span>
    </div>
  </a>`;
}
