/* ============================================================
   LÚMINA Beauty · contacto.js — Horarios y canales configurables.
   No se publican teléfonos ni redes hasta configurarse en el panel.
   ============================================================ */

function renderHours() {
  const wrap = document.getElementById("hoursList");
  const h = DB.settings.hours;
  const row = (label, d) => {
    if (d.closed) return `<div class="hours-row"><span>${label}</span><span class="closed">Cerrado</span></div>`;
    return `<div class="hours-row"><span>${label}</span><span>${prettyTime(d.open)} – ${prettyTime(d.close)}</span></div>`;
  };
  wrap.innerHTML = row("Lunes a viernes", h.mon) + row("Sábado", h.sat) + row("Domingo", h.sun);
}

function renderChannels() {
  document.getElementById("addrLine").textContent = DB.settings.address;
  const c = DB.settings.contact;
  const wa = document.getElementById("whatsappZone");
  if (c.whatsapp) {
    const digits = String(c.whatsapp).replace(/[^\d]/g, "");
    wa.innerHTML = `<a class="btn btn--lav btn--sm" href="https://wa.me/${digits}" target="_blank" rel="noopener">${icon("phone")} Escríbenos por WhatsApp</a>`;
  } else {
    wa.innerHTML = `<p class="muted" style="font-size:.88rem;margin:0">El canal de WhatsApp se está configurando. Mientras tanto, reserva en línea con unos pocos pasos.</p>`;
  }
  const social = document.getElementById("socialZone");
  const links = [
    c.instagram ? { icon: "instagram", href: c.instagram, label: "Instagram" } : null,
    c.facebook ? { icon: "facebook", href: c.facebook, label: "Facebook" } : null,
    c.tiktok ? { icon: "tiktok", href: c.tiktok, label: "TikTok" } : null
  ].filter(Boolean);
  social.innerHTML = links.length
    ? `<div class="footer-social" style="margin-top:0">${links.map(l => `<a href="${l.href}" target="_blank" rel="noopener" aria-label="${l.label}">${icon(l.icon)}</a>`).join("")}</div>`
    : `<p class="muted" style="font-size:.84rem;margin:0">Redes sociales próximamente.</p>`;
}

document.addEventListener("DOMContentLoaded", () => { renderHours(); renderChannels(); });
