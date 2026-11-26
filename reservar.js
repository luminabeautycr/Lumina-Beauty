/* ============================================================
   LÚMINA Beauty · reservar.js — Wizard de solicitud de citas.
   · Sin cuenta obligatoria.
   · Servicios combinados: la duración total se calcula interno.
   · Solo se ofrecen horarios libres; citas pendientes ocupan franja.
   ============================================================ */

const W = {
  step: 1,
  services: new Set(),
  mode: null,          // "casa" | "domicilio"
  date: "",
  slot: null,          // {start,end}
  name: "", phone: "", email: "", district: "", address: "", notes: "",
  consent: false
};

const STEPS = [
  [1, "Servicios"],
  [2, "Modalidad"],
  [3, "Fecha y hora"],
  [4, "Tus datos"],
  [5, "Resumen"]
];

/* ---------- Paso 1: servicios ---------- */
function renderServicePicker() {
  const wrap = document.getElementById("svcPick");
  const cats = ["nails", "brows", "lashes"];
  let html = "";
  cats.forEach(cat => {
    const list = servicesByCat(cat);
    if (!list.length) return;
    html += `<div class="svc-group-label">${CATEGORIES[cat].label}</div>`;
    html += list.map(s => `
      <label class="svc-pick-row ${W.services.has(s.id) ? "selected" : ""}" data-id="${s.id}">
        <input type="checkbox" ${W.services.has(s.id) ? "checked" : ""}>
        <span class="t">
          <strong>${s.name}</strong>
          <small>${s.desc}</small>
        </span>
        <span class="price" style="font-size:1rem">${fmtPrice(s.price)}</span>
      </label>`).join("");
  });
  wrap.innerHTML = html;
  wrap.querySelectorAll(".svc-pick-row").forEach(row => {
    row.addEventListener("click", e => {
      if (e.target.tagName !== "INPUT") e.preventDefault();
      const id = row.dataset.id;
      if (W.services.has(id)) { W.services.delete(id); row.classList.remove("selected"); row.querySelector("input").checked = false; }
      else { W.services.add(id); row.classList.add("selected"); row.querySelector("input").checked = true; }
      W.slot = null; renderSlotsIfDate();
    });
  });
}

/* ---------- Paso 2: modalidad ---------- */
function renderMode() {
  document.querySelectorAll(".pick-card").forEach(c => {
    c.classList.toggle("selected", c.dataset.mode === W.mode);
    c.addEventListener("click", () => {
      W.mode = c.dataset.mode;
      renderMode();
    });
  });
}

/* ---------- Paso 3: fechas y horarios ---------- */
function initDateInput() {
  const input = document.getElementById("pickDate");
  input.min = todayISO();
  input.addEventListener("change", () => { W.date = input.value; W.slot = null; renderSlots(); });
}

function totalSelectedMin() { return totalDuration([...W.services]); }

function renderSlotsIfDate() { if (W.date) renderSlots(); }

function renderSlots() {
  const zone = document.getElementById("slotZone");
  const note = document.getElementById("slotNote");
  if (!W.date) { zone.innerHTML = ""; note.textContent = "Elige primero una fecha para ver los horarios disponibles."; return; }

  const res = Dispo.slots(W.date, totalSelectedMin());
  if (res.closed) {
    zone.innerHTML = "";
    note.textContent = res.reason === "pasado"
      ? "Esa fecha ya pasó; selecciona una fecha de hoy en adelante."
      : "Ese día no atendemos (revisá el calendario: domingos cerrado y fechas especiales bloqueadas).";
    return;
  }
  if (!res.list.length) {
    zone.innerHTML = "";
    note.textContent = "No quedan franjas disponibles para la combinación elegida ese día. Prueba otra fecha.";
    return;
  }
  zone.innerHTML = `<div class="slot-grid">${res.list.map((s, i) =>
    `<button type="button" class="slot-btn ${W.slot && W.slot.start === s.start ? "selected" : ""}" data-i="${i}" ${s.free ? "" : "disabled"} title="${s.free ? "Disponible" : "Ocupado"}">${prettyTime(s.start)}</button>`
  ).join("")}</div>`;
  note.textContent = res.list.some(s => !s.free)
    ? "Los horarios atenuados ya están ocupados o bloqueados."
    : "Franjas disponibles para tu combinación de servicios.";
  zone.querySelectorAll(".slot-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      W.slot = res.list[Number(btn.dataset.i)];
      zone.querySelectorAll(".slot-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
    });
  });
}

/* ---------- Paso 4: validación de datos ---------- */
function setInvalid(id, bad) { document.getElementById(id).classList.toggle("invalid", bad); }

function readStep4() {
  W.name = document.getElementById("fNameIn").value.trim();
  W.phone = document.getElementById("fPhoneIn").value.trim();
  W.email = document.getElementById("fEmailIn").value.trim();
  W.district = document.getElementById("fDistrictIn").value.trim();
  W.address = document.getElementById("fAddressIn").value.trim();
  W.notes = document.getElementById("fNotes").value.trim();
}

function validateStep4() {
  readStep4();
  let ok = true;
  setInvalid("fName", !W.name); if (!W.name) ok = false;
  const phoneOk = W.phone.replace(/[^\d+]/g, "").length >= 8;
  setInvalid("fPhone", !phoneOk); if (!phoneOk) ok = false;
  if (W.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(W.email)) { setInvalid("fEmail", true); ok = false; } else setInvalid("fEmail", false);
  if (W.mode === "domicilio") {
    setInvalid("fDistrict", !W.district); if (!W.district) ok = false;
    setInvalid("fAddress", !W.address); if (!W.address) ok = false;
  }
  return ok;
}

/* ---------- Paso 5: resumen ---------- */
function serviceName(id) { const s = findService(id); return s ? s.name : id; }

function renderSummary() {
  const box = document.getElementById("summaryBox");
  const names = [...W.services].map(serviceName);
  const priceLines = [...W.services].map(id => {
    const s = findService(id);
    return `<div class="summary-row"><span class="k">${s.name}</span><span class="v">${fmtPrice(s.price)}</span></div>`;
  }).join("");

  let feeLine = "";
  if (W.mode === "domicilio") {
    const fee = DB.settings.visit.baseFee;
    feeLine = `<div class="summary-row"><span class="k">Desplazamiento a domicilio</span><span class="v">${fee ? "Desde " + fmtPrice(fee) : "Por cotizar según zona"}</span></div>`;
  }
  box.innerHTML = `
    <div class="summary-row"><span class="k">Servicios</span><span class="v"><strong>${names.join(" · ")}</strong></span></div>
    ${priceLines}
    <div class="summary-row"><span class="k">Modalidad</span><span class="v">${W.mode === "domicilio" ? "A domicilio" : "En nuestro espacio (Alajuelita)"}</span></div>
    ${W.mode === "domicilio" ? `<div class="summary-row"><span class="k">Distrito / zona</span><span class="v">${W.district}</span></div>
    <div class="summary-row"><span class="k">Dirección</span><span class="v">${W.address}</span></div>` : ""}
    ${feeLine}
    <div class="summary-row"><span class="k">Fecha</span><span class="v">${prettyDate(W.date)}</span></div>
    <div class="summary-row"><span class="k">Hora</span><span class="v"><strong>${prettyTime(W.slot.start)}</strong></span></div>
    <div class="summary-row"><span class="k">Nombre</span><span class="v">${W.name}</span></div>
    <div class="summary-row"><span class="k">Teléfono</span><span class="v">${W.phone}</span></div>
    ${W.email ? `<div class="summary-row"><span class="k">Correo</span><span class="v">${W.email}</span></div>` : ""}
    ${W.notes ? `<div class="summary-row"><span class="k">Notas</span><span class="v">${W.notes}</span></div>` : ""}
    <p class="date-note" style="margin-top:.8rem">Los precios finales y la tarifa de domicilio se confirman al confirmar la cita; la solicitud no es un pago.</p>`;
}

/* ---------- Navegación del wizard ---------- */
function renderPills() {
  const bar = document.getElementById("stepsBar");
  bar.innerHTML = STEPS.map(([n, label]) => {
    const cls = n === W.step ? "active" : n < W.step ? "done" : "";
    return `<span class="step-pill ${cls}"><span class="n">${n}</span>${label}</span>`;
  }).join("");
}

function showPanel() {
  STEPS.forEach(([n]) => document.getElementById("panel-" + n).classList.toggle("current", n === W.step));
  document.getElementById("panel-done").classList.remove("current");
  document.getElementById("wizardNav").style.display = "flex";
  renderPills();
  const back = document.getElementById("btnBack");
  const next = document.getElementById("btnNext");
  back.disabled = W.step === 1;
  next.textContent = W.step === 5 ? "Enviar solicitud" : "Continuar";
  document.getElementById("domicilioFields").classList.toggle("hidden", W.mode !== "domicilio");
  if (W.step === 3) renderSlots();
  if (W.step === 5) renderSummary();
}

function validateStep(n) {
  if (n === 1) { if (!W.services.size) { toast("Selecciona al menos un servicio.", "err"); return false; } }
  if (n === 2) { if (!W.mode) { toast("Elige si es en nuestro espacio o a domicilio.", "err"); return false; } }
  if (n === 3) {
    if (!W.date) { toast("Selecciona una fecha para tu cita.", "err"); return false; }
    if (Dispo.isClosedDate(W.date)) { toast("Ese día no atendemos; prueba otra fecha.", "err"); return false; }
    if (!W.slot) { toast("Elige uno de los horarios disponibles.", "err"); return false; }
  }
  if (n === 4) { if (!validateStep4()) { toast("Revisa los datos marcados en rojo.", "err"); return false; } }
  return true;
}

function submitBooking(btn) {
  if (!document.getElementById("fConsent").checked) { toast("Debes aceptar el uso de tus datos para coordinar la cita.", "err"); return; }
  btn.classList.add("loading");
  btn.disabled = true;
  const label = btn.querySelector(".label") || btn;
  label.dataset.txt = label.textContent; label.textContent = "Enviando…";

  setTimeout(() => {
    const booking = {
      id: DB.uid("bk"),
      ref: DB.nextRef(),
      createdAt: new Date().toISOString(),
      date: W.date,
      start: W.slot.start,
      end: W.slot.end,
      mode: W.mode,
      services: [...W.services],
      name: W.name,
      phone: W.phone,
      email: W.email,
      district: W.district,
      address: W.address,
      notes: W.notes,
      status: "pending",
      prepay: false,
      adminNotes: ""
    };
    DB.bookings.push(booking);
    const c = getClient(W.phone);
    c.name = W.name; if (W.email) c.email = W.email;
    c.history.push(booking.ref);
    DB.save();

    document.getElementById("doneRef").textContent = "Solicitud " + booking.ref;
    document.getElementById("wizardNav").style.display = "none";
    STEPS.forEach(([n]) => document.getElementById("panel-" + n).classList.remove("current"));
    document.getElementById("panel-done").classList.add("current");
    toast("Solicitud enviada con éxito.", "ok");
  }, 700);
}

/* ---------- Arranque ---------- */
document.addEventListener("DOMContentLoaded", () => {
  // Preselección por URL: reservar.html?services=id1,id2
  const q = new URLSearchParams(location.search);
  (q.get("services") || "").split(",").filter(Boolean).forEach(id => { if (findService(id)) W.services.add(id); });

  renderServicePicker();
  renderMode();
  initDateInput();
  showPanel();

  document.getElementById("loadSlots").addEventListener("click", () => {
    W.date = document.getElementById("pickDate").value;
    renderSlots();
  });

  document.getElementById("btnBack").addEventListener("click", () => {
    if (W.step > 1) { W.step--; showPanel(); }
  });

  document.getElementById("btnNext").addEventListener("click", () => {
    if (!validateStep(W.step)) return;
    if (W.step < 5) { W.step++; showPanel(); return; }
    submitBooking(document.getElementById("btnNext"));
  });

  document.getElementById("newBooking").addEventListener("click", () => {
    W.services.clear(); W.mode = null; W.date = ""; W.slot = null;
    W.name = W.phone = W.email = W.district = W.address = W.notes = "";
    ["fNameIn","fPhoneIn","fEmailIn","fDistrictIn","fAddressIn","fNotes"].forEach(id => document.getElementById(id).value = "");
    document.getElementById("fConsent").checked = false;
    document.getElementById("pickDate").value = "";
    document.getElementById("slotZone").innerHTML = "";
    document.getElementById("slotNote").textContent = "";
    W.step = 1; renderServicePicker(); renderMode(); showPanel();
  });
});
