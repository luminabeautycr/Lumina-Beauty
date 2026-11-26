/* ============================================================
   LÚMINA Beauty · club.js — Tarjeta digital de sellos pública.
   Consulta por teléfono; la administración carga los sellos
   desde el panel privado al completar cada visita.
   ============================================================ */

function normalizePhone(p) { return String(p || "").replace(/[^\d+]/g, "").trim(); }

function renderClubRewardDefault() {
  const el = document.getElementById("clubRewardText");
  if (el) el.textContent = DB.settings.club.reward;
}

function clientRaw(phone) {
  return DB.clients[normalizePhone(phone)] || null;
}

function renderStampCard(phone, nameInput) {
  const card = document.getElementById("stampCard");
  const raw = clientRaw(phone);
  const needed = DB.settings.club.needed || 10;
  const stamps = raw ? (raw.stamps || 0) : 0;
  const name = (raw && raw.name) || nameInput || "Mi tarjeta Club";

  card.hidden = false;
  document.getElementById("stampName").textContent = name;
  document.getElementById("stampRef").textContent = "Tel. " + phone;
  document.getElementById("stampBar").style.width = Math.min(100, (stamps / needed) * 100) + "%";

  const grid = document.getElementById("stampGrid");
  let html = "";
  for (let i = 0; i < needed; i++) {
    if (i < stamps) {
      html += `<div class="stamp filled" title="Sello ${i + 1}">${icon("stamp")}</div>`;
    } else {
      html += `<div class="stamp">${i + 1}</div>`;
    }
  }
  grid.innerHTML = html;

  const badge = document.getElementById("stampBadge");
  const rewardLine = document.getElementById("stampReward");
  if (stamps >= needed) {
    badge.textContent = "¡Tarjeta completa!";
    badge.className = "badge badge--active";
    rewardLine.innerHTML = `<strong>Recompensa lista:</strong> ${DB.settings.club.reward} Canjéala en tu próxima cita con la administradora.`;
  } else {
    badge.textContent = "En progreso";
    badge.className = "badge badge--soon";
    const rest = needed - stamps;
    rewardLine.innerHTML = `Te faltan <strong>${rest} ${rest === 1 ? "sello" : "sellos"}</strong> para tu recompensa. Recompensa: ${DB.settings.club.reward}`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderClubRewardDefault();
  document.getElementById("clubLook").addEventListener("click", () => {
    const phone = normalizePhone(document.getElementById("clubPhone").value);
    const name = document.getElementById("clubName").value.trim();
    if (!phone) { toast("Ingresa el teléfono que usas al reservar.", "err"); return; }
    renderStampCard(phone, name);
    document.getElementById("stampCard").scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
  document.getElementById("clubPhone").addEventListener("keydown", e => { if (e.key === "Enter") document.getElementById("clubLook").click(); });
});
