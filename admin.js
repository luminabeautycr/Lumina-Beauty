/* ============================================================
   LÚMINA Beauty · admin.js — Núcleo del panel privado:
   acceso, navegación, resumen, citas y calendario.
   ============================================================ */

const AdmRender = {};
let currentView = "resumen";
let citaFilter = "all";
let calCursor = new Date();

/* ---------------- Autenticación ---------------- */
async function attemptLogin() {
  const u = document.getElementById("adUser").value.trim();
  const p = document.getElementById("adPass").value;
  const err = document.getElementById("loginErr");
  err.textContent = "";
  const adm = await checkAdmin(u, p);
  if (!adm) { err.textContent = "Usuario o contraseña incorrectos. Intenta de nuevo."; return; }
  setAdminSession(adm.user);
  showShell(adm);
}

function showShell(adm) {
  document.getElementById("loginWrap").classList.add("hidden");
  document.getElementById("admShell").classList.remove("hidden");
  document.getElementById("admUserLabel").textContent = (adm ? adm.name : "Sesión") + " · " + (adm ? adm.user : "");
  document.getElementById("todayChip").textContent = new Date().toLocaleDateString("es-CR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  route(currentView);
}

/* ---------------- Navegación ---------------- */
const VIEW_TITLES = {
  resumen: "Resumen del negocio", citas: "Citas y solicitudes", calendario: "Calendario y bloqueos",
  servicios: "Servicios y precios", promociones: "Promociones", galeria: "Galería de trabajos",
  clientas: "Clientas e historial", opiniones: "Testimonios", config: "Configuración general"
};

function route(view) {
  currentView = view;
  document.querySelectorAll("#admNav button").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  document.querySelectorAll(".adm-section").forEach(s => s.classList.remove("current"));
  document.getElementById("view-" + view).classList.add("current");
  document.getElementById("viewTitle").textContent = VIEW_TITLES[view] || view;
  if (AdmRender[view]) AdmRender[view]();
}

/* ---------------- Modal genérico ---------------- */
function openModal(title, html) {
  document.getElementById("amTitle").textContent = title;
  document.getElementById("amBody").innerHTML = html;
  document.getElementById("admModal").classList.add("open");
}
function closeModal() { document.getElementById("admModal").classList.remove("open"); }

/* ---------------- Utilidades de citas ---------------- */
function statusTag(s) {
  const map = { pending: ["pending", "Pendiente"], confirmed: ["confirmed", "Confirmada"], completed: ["completed", "Completada"], rejected: ["rejected", "Rechazada"] };
  const [cls, label] = map[s] || ["pending", s];
  return `<span class="tag tag--${cls}">${label}</span>`;
}
function bookingNames(b) { return b.services.map(id => findService(id)?.name || id).join(", "); }
function sortedBookings() {
  return [...DB.bookings].sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start));
}

/* ---------------- Resumen ---------------- */
function renderResumen() {
  const today = todayISO();
  const pending = DB.bookings.filter(b => b.status === "pending");
  const upcomingConf = DB.bookings.filter(b => b.status === "confirmed" && b.date >= today);
  const completed = DB.bookings.filter(b => b.status === "completed");
  const clientCount = Object.keys(DB.clients).length;

  document.getElementById("statRow").innerHTML = `
    <div class="stat-card accent-lav"><div class="lab">Solicitudes pendientes</div><div class="val">${pending.length}</div><div class="sub">Por aceptar o rechazar</div></div>
    <div class="stat-card"><div class="lab">Confirmadas próximas</div><div class="val">${upcomingConf.length}</div><div class="sub">Desde hoy en adelante</div></div>
    <div class="stat-card"><div class="lab">Completadas</div><div class="val">${completed.length}</div><div class="sub">Servicios realizados</div></div>
    <div class="stat-card"><div class="lab">Clientas registradas</div><div class="val">${clientCount}</div><div class="sub">Con historial o sellos</div></div>`;

  const upcoming = sortedBookings().filter(b => (b.status === "pending" || b.status === "confirmed") && b.date >= today).slice(0, 6);
  document.getElementById("upcomingList").innerHTML = upcoming.length ? upcoming.map(b => `
    <div style="display:flex;justify-content:space-between;gap:1rem;align-items:center;padding:.7rem 0;border-bottom:1px solid var(--adm-line)">
      <div><strong>${b.name}</strong><div class="sub">${prettyDate(b.date)} · ${prettyTime(b.start)} · ${b.mode === "domicilio" ? "Domicilio" : "En espacio"}</div></div>
      <div style="text-align:right">${statusTag(b.status)}<div class="sub">${bookingNames(b)}</div></div>
    </div>`).join("") : `<p class="admin-empty">No hay citas próximas.</p>`;

  const counts = {};
  DB.bookings.forEach(b => b.services.forEach(id => { counts[id] = (counts[id] || 0) + 1; }));
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const max = entries[0]?.[1] || 1;
  document.getElementById("topServices").innerHTML = entries.length ? entries.map(([id, n]) => `
    <div class="bar-row"><span>${findService(id)?.name || id}</span>
      <div class="bar-track"><div class="bar-fill" style="width:${Math.round((n / max) * 100)}%"></div></div>
      <strong>${n}</strong></div>`).join("") : `<p class="admin-empty">Aún no hay citas registradas.</p>`;

  let revenue = 0;
  completed.forEach(b => {
    b.services.forEach(id => { const s = findService(id); if (s && s.price) revenue += Number(s.price); });
    if (b.mode === "domicilio" && DB.settings.visit.baseFee) revenue += Number(DB.settings.visit.baseFee);
  });
  document.getElementById("revenueBox").innerHTML = `
    <div class="stat-card accent-lav" style="margin-bottom:1rem"><div class="lab">Ingreso estimado acumulado</div><div class="val">₡ ${revenue.toLocaleString("es-CR")}</div>
    <div class="sub">Suma de precios registrados en citas completadas + tarifa base de domicilio.</div></div>
    <p class="muted-sm">Cuando un servicio no tiene precio registrado, no se incluye en el total.</p>`;
}

/* ---------------- Citas ---------------- */
function renderCitas() {
  const wrap = document.getElementById("citasTable");
  let list = sortedBookings();
  if (citaFilter !== "all") list = list.filter(b => b.status === citaFilter);
  if (!list.length) {
    wrap.innerHTML = `<tbody><tr><td colspan="7" style="text-align:center;padding:1.6rem" class="muted-sm">No hay solicitudes en esta categoría.</td></tr></tbody>`;
    return;
  }
  wrap.innerHTML = `
  <thead><tr>
    <th style="width:17%">Fecha y hora</th><th style="width:18%">Clienta</th><th style="width:24%">Servicios</th>
    <th style="width:11%">Modalidad</th><th style="width:12%">Estado</th><th style="width:9%">Anticipo</th><th style="width:22%">Acciones</th>
  </tr></thead>
  <tbody>${list.map(b => {
    const acts = [];
    if (b.status === "pending") {
      acts.push(`<button class="abtn abtn--ok abtn--sm" data-act="accept" data-id="${b.id}">Aceptar</button>`);
      acts.push(`<button class="abtn abtn--danger abtn--sm" data-act="reject" data-id="${b.id}">Rechazar</button>`);
    }
    if (b.status === "confirmed") {
      acts.push(`<button class="abtn abtn--primary abtn--sm" data-act="complete" data-id="${b.id}">Completar</button>`);
      acts.push(`<button class="abtn abtn--warn abtn--sm" data-act="prepay" data-id="${b.id}">${b.prepay ? "Quitar anticipo" : "Confirmar anticipo"}</button>`);
    }
    if (b.status === "rejected") acts.push(`<button class="abtn abtn--sm" data-act="reopen" data-id="${b.id}">Reactivar</button>`);
    acts.push(`<button class="abtn abtn--sm" data-act="detail" data-id="${b.id}">Detalle</button>`);
    return `<tr>
      <td>${prettyDate(b.date)}<div class="sub">${prettyTime(b.start)}</div></td>
      <td><span class="who">${b.name}</span><div class="sub">${b.phone}${b.email ? " · " + b.email : ""}</div></td>
      <td>${bookingNames(b)}</td>
      <td>${b.mode === "domicilio" ? "Domicilio" : "Espacio"}</td>
      <td>${statusTag(b.status)}${b.prepay ? `<div style="margin-top:.3rem"><span class="tag tag--prepay">Anticipo sí</span></div>` : ""}</td>
      <td>${b.prepay ? "Sí" : "No"}</td>
      <td><div class="row-actions">${acts.join("")}</div></td>
    </tr>`;
  }).join("")}</tbody>`;

  wrap.querySelectorAll("button[data-act]").forEach(btn => {
    btn.addEventListener("click", () => citaAction(btn.dataset.act, btn.dataset.id));
  });
}

function citaAction(act, id) {
  const b = DB.bookings.find(x => x.id === id);
  if (!b) return;
  if (act === "accept") { b.status = "confirmed"; toast("Solicitud aceptada y confirmada."); }
  if (act === "reject") { b.status = "rejected"; toast("Solicitud rechazada; el horario queda libre.", "err"); }
  if (act === "complete") { b.status = "completed"; grantStampFromBooking(b); toast("Cita completada. Sello registrado si aplica."); }
  if (act === "reopen") { b.status = "pending"; toast("Solicitud reactivada como pendiente."); }
  if (act === "prepay") { b.prepay = !b.prepay; toast(b.prepay ? "Anticipo marcado como confirmado." : "Anticipo retirado."); }
  if (act === "detail") { openBookingDetail(b); DB.save(); renderCitas(); route(currentView); return; }
  DB.save(); renderCitas(); route("resumen");
}

function grantStampFromBooking(b) {
  const c = getClient(b.phone);
  if (!c.history.includes(b.ref)) c.history.push(b.ref);
  c.stamps = (c.stamps || 0) + 1;
  c.name = b.name;
}

function openBookingDetail(b) {
  openModal("Detalle de solicitud " + b.ref, `
    <div class="summary-box" style="background:var(--adm-bg)">
      <div class="summary-row"><span class="k">Cliente</span><span class="v">${b.name} · ${b.phone}</span></div>
      ${b.email ? `<div class="summary-row"><span class="k">Correo</span><span class="v">${b.email}</span></div>` : ""}
      <div class="summary-row"><span class="k">Fecha</span><span class="v">${prettyDate(b.date)} · ${prettyTime(b.start)} – ${prettyTime(b.end)}</span></div>
      <div class="summary-row"><span class="k">Modalidad</span><span class="v">${b.mode === "domicilio" ? "A domicilio" : "En espacio (Alajuelita)"}</span></div>
      ${b.mode === "domicilio" ? `<div class="summary-row"><span class="k">Zona</span><span class="v">${b.district || "—"}</span></div>
      <div class="summary-row"><span class="k">Dirección</span><span class="v">${b.address || "—"}</span></div>` : ""}
      <div class="summary-row"><span class="k">Servicios</span><span class="v">${bookingNames(b)}</span></div>
      <div class="summary-row"><span class="k">Estado</span><span class="v">${statusTag(b.status)}</span></div>
      ${b.notes ? `<div class="summary-row"><span class="k">Notas de la clienta</span><span class="v">${b.notes}</span></div>` : ""}
    </div>
    <div class="afield"><label>Nota interna de administración</label>
      <textarea id="admNote">${b.adminNotes || ""}</textarea></div>
    <div style="display:flex;gap:.6rem;justify-content:flex-end">
      <button class="abtn" id="admNoteSave">Guardar nota</button>
    </div>`);
  document.getElementById("admNoteSave").addEventListener("click", () => {
    b.adminNotes = document.getElementById("admNote").value;
    DB.save(); closeModal(); toast("Nota guardada.");
  });
}

/* ---------------- Calendario ---------------- */
let calSelected = todayISO();

function renderCalendar() {
  const y = calCursor.getFullYear(), m = calCursor.getMonth();
  const monthName = calCursor.toLocaleDateString("es-CR", { month: "long", year: "numeric" });
  document.getElementById("calTitle").textContent = monthName;
  const first = new Date(y, m, 1);
  const startDow = first.getDay();
  const daysInMonth = new Date(y, m + 1, 0).getDate();
  const dowNames = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
  let html = dowNames.map(d => `<div class="cal-dow">${d}</div>`).join("");
  for (let i = 0; i < startDow; i++) html += `<div class="cal-day other"></div>`;
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = toISODate(new Date(y, m, d));
    const evs = DB.bookings.filter(b => b.date === iso && (b.status === "pending" || b.status === "confirmed"));
    const blocked = DB.settings.blockedDates.includes(iso);
    const todayCls = iso === todayISO() ? "today" : "";
    html += `<div class="cal-day ${todayCls} ${blocked ? "blocked" : ""}" data-iso="${iso}">
      <div class="dnum">${d}</div>
      ${evs.map(b => `<div class="ev ${b.status}">${prettyTime(b.start)} ${b.name.split(" ")[0]}</div>`).join("")}
    </div>`;
  }
  document.getElementById("calGrid").innerHTML = html;
  document.querySelectorAll(".cal-day[data-iso]").forEach(el => {
    el.addEventListener("click", () => { calSelected = el.dataset.iso; renderCalDetail(); });
  });
  renderCalDetail();
}

function renderCalDetail() {
  const box = document.getElementById("calDayDetail");
  const iso = calSelected;
  const dayBookings = DB.bookings.filter(b => b.date === iso);
  const blocked = DB.settings.blockedDates.includes(iso);
  const slots = (DB.settings.blockedSlots || []).filter(s => s.date === iso);
  let rows = dayBookings.map(b => `
    <div style="padding:.6rem 0;border-bottom:1px solid var(--adm-line)">
      <strong>${prettyTime(b.start)}</strong> · ${b.name} <span class="sub">(${bookingNames(b)})</span><br>${statusTag(b.status)}
    </div>`).join("");
  box.innerHTML = `
    <p class="muted-sm">${prettyDate(iso)}</p>
    ${rows || "<p class='muted-sm'>Sin citas este día.</p>"}
    ${slots.map((s, i) => `<div class="sub" style="margin:.3rem 0">Bloqueo: ${prettyTime(s.start)} – ${prettyTime(s.end)}
      <button class="abtn abtn--danger abtn--sm" data-unblock-slot="${i}">Quitar</button></div>`).join("")}
    <div style="display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1rem">
      <button class="abtn ${blocked ? "abtn--ok" : "abtn--warn"}" id="blockDayBtn">${blocked ? "Desbloquear este día" : "Bloquear todo el día"}</button>
    </div>
    <div class="afield-row" style="margin-top:1rem">
      <div class="afield"><label>Inicio de franja</label><select id="blkStart">${timeOptions("08:00", "17:30")}</select></div>
      <div class="afield"><label>Fin de franja</label><select id="blkEnd">${timeOptions("08:30", "18:00")}</select></div>
    </div>
    <button class="abtn abtn--warn" id="blockSlotBtn">Bloquear franja horaria</button>`;

  document.getElementById("blockDayBtn").addEventListener("click", () => {
    const arr = DB.settings.blockedDates;
    const ix = arr.indexOf(iso);
    if (ix >= 0) arr.splice(ix, 1); else arr.push(iso);
    DB.save(); renderCalendar(); toast(ix >= 0 ? "Día desbloqueado." : "Día bloqueado para reservas.");
  });
  document.getElementById("blockSlotBtn").addEventListener("click", () => {
    const s = document.getElementById("blkStart").value, e = document.getElementById("blkEnd").value;
    if (s >= e) { toast("La franja debe tener inicio antes del fin.", "err"); return; }
    DB.settings.blockedSlots.push({ date: iso, start: s, end: e });
    DB.save(); renderCalendar(); toast("Franja bloqueada.");
  });
  box.querySelectorAll("[data-unblock-slot]").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.unblockSlot);
      (DB.settings.blockedSlots || []).splice(i, 1);
      DB.save(); renderCalendar();
    });
  });
}

function timeOptions(from, to) {
  const mins = [];
  const f = Dispo.min(from), t = Dispo.min(to);
  for (let m = f; m <= t; m += 30) mins.push(Dispo.hm(m));
  return mins.map(t => `<option value="${t}">${prettyTime(t)}</option>`).join("");
}

/* ---------------- Registro de renderers ---------------- */
AdmRender.resumen = renderResumen;
AdmRender.citas = renderCitas;
AdmRender.calendario = renderCalendar;

/* ---------------- Arranque ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("loginForm").addEventListener("submit", e => { e.preventDefault(); attemptLogin(); });
  document.getElementById("admLogout").addEventListener("click", () => { clearAdminSession(); location.reload(); });
  document.querySelectorAll("#admNav button").forEach(b => b.addEventListener("click", () => route(b.dataset.view)));
  document.getElementById("amClose").addEventListener("click", closeModal);
  document.getElementById("admModal").addEventListener("click", e => { if (e.target.id === "admModal") closeModal(); });
  document.getElementById("calPrev").addEventListener("click", () => { calCursor = new Date(calCursor.getFullYear(), calCursor.getMonth() - 1, 1); renderCalendar(); });
  document.getElementById("calNext").addEventListener("click", () => { calCursor = new Date(calCursor.getFullYear(), calCursor.getMonth() + 1, 1); renderCalendar(); });
  document.querySelectorAll("#citaTabs .tab").forEach(t => t.addEventListener("click", () => {
    document.querySelectorAll("#citaTabs .tab").forEach(x => x.classList.remove("active"));
    t.classList.add("active"); citaFilter = t.dataset.f; renderCitas();
  }));
  document.querySelectorAll("[data-goto]").forEach(b => b.addEventListener("click", () => route(b.dataset.goto)));

  if (adminSession()) {
    const adm = DB.state.admins.find(a => a.user === adminSession());
    showShell(adm || { name: "Administradora", user: adminSession() });
  } else {
    document.getElementById("loginWrap").classList.remove("hidden");
  }
});
