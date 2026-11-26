/* ============================================================
   LÚMINA Beauty · admin-more.js
   Clientas y sellos · Opiniones · Configuración general
   ============================================================ */

/* ---------------- Clientas ---------------- */
function renderClients() {
  const wrap = document.getElementById("clientsTable");
  const entries = Object.entries(DB.clients);
  if (!entries.length) {
    wrap.innerHTML = `<tbody><tr><td colspan="6" style="text-align:center;padding:1.6rem" class="muted-sm">Las clientas aparecen aquí al hacer su primera reserva o al registrar un sello.</td></tr></tbody>`;
    return;
  }
  const needed = DB.settings.club.needed || 10;
  wrap.innerHTML = `<thead><tr>
    <th style="width:22%">Clienta</th><th style="width:16%">Teléfono</th><th style="width:12%">Citas</th>
    <th style="width:18%">Sellos</th><th style="width:14%">Progreso</th><th style="width:18%">Acciones</th>
  </tr></thead><tbody>${entries.map(([phone, c]) => {
    const stamps = c.stamps || 0;
    const done = stamps >= needed;
    return `<tr>
      <td><strong>${c.name || "Sin nombre"}</strong>${c.email ? `<div class="sub">${c.email}</div>` : ""}</td>
      <td>${phone}</td>
      <td>${(c.history || []).length}</td>
      <td><strong>${stamps}</strong> / ${needed}</td>
      <td><div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, (stamps / needed) * 100)}%"></div></div></td>
      <td><div class="row-actions">
        <button class="abtn abtn--sm" data-stamp="plus" data-phone="${phone}">+ Sello</button>
        <button class="abtn abtn--sm" data-stamp="minus" data-phone="${phone}">−</button>
        <button class="abtn ${done ? "abtn--primary" : "abtn--sm"}" data-redeem="${phone}" ${done ? "" : "disabled"}>Canjear</button>
        <button class="abtn abtn--sm" data-chistory="${phone}">Historial</button>
      </div></td>
    </tr>`;
  }).join("")}</tbody>`;

  wrap.querySelectorAll("[data-stamp]").forEach(b => b.addEventListener("click", () => {
    const c = getClient(b.dataset.phone);
    c.stamps = Math.max(0, (c.stamps || 0) + (b.dataset.stamp === "plus" ? 1 : -1));
    DB.save(); renderClients();
  }));
  wrap.querySelectorAll("[data-redeem]").forEach(b => b.addEventListener("click", () => {
    const c = getClient(b.dataset.redeem);
    if ((c.stamps || 0) < (DB.settings.club.needed || 10)) return;
    c.stamps = 0; DB.save(); renderClients(); toast("Recompensa canjeada; tarjeta reiniciada.");
  }));
  wrap.querySelectorAll("[data-chistory]").forEach(b => b.addEventListener("click", () => clientHistoryModal(b.dataset.chistory)));
}

function clientHistoryModal(phone) {
  const c = DB.clients[phone];
  if (!c) return;
  const rows = (c.history || []).map(ref => {
    const b = DB.bookings.find(x => x.ref === ref);
    return b ? `<div style="padding:.55rem 0;border-bottom:1px solid var(--adm-line)">
      <strong>${b.ref}</strong> · ${prettyDate(b.date)} ${prettyTime(b.start)}<div class="sub">${bookingNames(b)} · ${statusTag(b.status)}</div></div>`
      : `<div>${ref} (registro antiguo)</div>`;
  }).join("");
  openModal("Historial de " + (c.name || phone), `
    <p class="muted-sm">Tel. ${phone} · Sellos: ${c.stamps || 0}</p>
    ${rows || "<p class='muted-sm'>Sin citas registradas.</p>"}`);
}

/* ---------------- Opiniones ---------------- */
function renderTests() {
  const wrap = document.getElementById("testList");
  if (!DB.testimonials.length) { wrap.innerHTML = `<p class="admin-empty">Aún no hay testimonios. Agrega los aprobados de tus clientas.</p>`; return; }
  wrap.innerHTML = DB.testimonials.map(t => `
    <div class="panel" style="padding:1.1rem 1.3rem;margin-bottom:.9rem">
      <div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap">
        <div><strong>${t.name || "Clienta"}</strong> <span class="sub" style="color:var(--adm-muted)">· ${t.service || "Belleza LÚMINA"}</span>
          <div style="color:#B4874F">${"★".repeat(t.rating || 5)}${"☆".repeat(5 - (t.rating || 5))}</div>
          <p style="margin:.5rem 0 0;font-style:italic;color:var(--adm-ink)">“${t.text}”</p>
        </div>
        <div class="row-actions">
          <label class="switch"><input type="checkbox" data-t-active="${t.id}" ${t.active ? "checked" : ""}> Visible</label>
          <button class="abtn abtn--danger abtn--sm" data-t-del="${t.id}">Eliminar</button>
        </div>
      </div>
    </div>`).join("");
  wrap.querySelectorAll("[data-t-active]").forEach(inp => inp.addEventListener("change", () => {
    const t = DB.testimonials.find(x => x.id === inp.dataset.tActive);
    t.active = inp.checked; DB.save(); toast(inp.checked ? "Testimonio publicado." : "Testimonio oculto.");
  }));
  wrap.querySelectorAll("[data-t-del]").forEach(b => b.addEventListener("click", () => {
    if (!confirm("¿Eliminar este testimonio?")) return;
    DB.testimonials = DB.testimonials.filter(x => x.id !== b.dataset.tDel);
    DB.save(); renderTests();
  }));
}

function testFormModal() {
  openModal("Nuevo testimonio", `
    <div class="afield"><label>Nombre de la clienta</label><input id="ttName"></div>
    <div class="afield-row">
      <div class="afield"><label>Servicio</label><input id="ttService" placeholder="Ej. Extensiones de pestañas"></div>
      <div class="afield"><label>Calificación (1–5)</label><select id="ttRating"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div>
    </div>
    <div class="afield"><label>Opinión</label><textarea id="ttText"></textarea></div>
    <div style="display:flex;gap:.6rem;justify-content:flex-end;margin-top:1rem">
      <button class="abtn" onclick="closeModal()">Cancelar</button>
      <button class="abtn abtn--primary" id="ttSave">Guardar</button>
    </div>`);
  document.getElementById("ttSave").addEventListener("click", () => {
    const text = document.getElementById("ttText").value.trim();
    if (text.length < 8) { toast("Escribe una opinión un poco más completa.", "err"); return; }
    DB.testimonials.push({
      id: DB.uid("tst"), name: document.getElementById("ttName").value.trim(),
      service: document.getElementById("ttService").value.trim(),
      rating: Number(document.getElementById("ttRating").value), text, active: true
    });
    DB.save(); closeModal(); renderTests(); toast("Testimonio guardado y visible.");
  });
}

/* ---------------- Configuración ---------------- */
const HOUR_LABELS = [["mon", "Lunes"], ["tue", "Martes"], ["wed", "Miércoles"], ["thu", "Jueves"], ["fri", "Viernes"], ["sat", "Sábado"]];

function renderConfig() {
  const h = DB.settings.hours;
  document.getElementById("hoursForm").innerHTML = HOUR_LABELS.map(([key, label]) => `
    <div class="afield-row">
      <div class="afield"><label>${label} · apertura</label><input type="time" data-hk="${key}" data-f="open" value="${h[key].open || ""}"></div>
      <div class="afield"><label>${label} · cierre</label><input type="time" data-hk="${key}" data-f="close" value="${h[key].close || ""}"></div>
    </div>`).join("") + `<p class="muted-sm">Domingo: cerrado de forma fija.</p>`;

  document.getElementById("visitBase").value = DB.settings.visit.baseFee ?? "";
  const zones = DB.settings.visit.zones || [];
  document.getElementById("zoneRows").innerHTML = zones.map((z, i) => `
    <div class="afield-row" data-zone="${i}">
      <div class="afield"><label>Zona / distrito</label><input data-zf="name" value="${z.name || ""}"></div>
      <div class="afield"><label>Tarifa (₡)</label><input type="number" data-zf="fee" value="${z.fee ?? ""}"></div>
    </div>`).join("");

  document.getElementById("clubNeeded").value = DB.settings.club.needed;
  document.getElementById("clubReward").value = DB.settings.club.reward;
  document.getElementById("setAddress").value = DB.settings.address;
  document.getElementById("setWa").value = DB.settings.contact.whatsapp;
  document.getElementById("setIg").value = DB.settings.contact.instagram;
  document.getElementById("setFb").value = DB.settings.contact.facebook;
  document.getElementById("setTt").value = DB.settings.contact.tiktok;
}

function bindConfig() {
  document.getElementById("saveHours").addEventListener("click", () => {
    document.querySelectorAll("[data-hk]").forEach(inp => {
      const key = inp.dataset.hk, f = inp.dataset.f;
      DB.settings.hours[key][f] = inp.value;
      DB.settings.hours[key].closed = false;
    });
    DB.settings.hours.sun.closed = true;
    DB.save(); toast("Horarios guardados.");
  });

  document.getElementById("addZone").addEventListener("click", () => {
    DB.settings.visit.zones = DB.settings.visit.zones || [];
    DB.settings.visit.zones.push({ name: "", fee: null });
    DB.save(); renderConfig();
  });

  document.getElementById("saveVisit").addEventListener("click", () => {
    DB.settings.visit.baseFee = document.getElementById("visitBase").value === "" ? null : Number(document.getElementById("visitBase").value);
    DB.settings.visit.zones = Array.from(document.querySelectorAll("[data-zone]")).map(row => ({
      name: row.querySelector('[data-zf="name"]').value.trim(),
      fee: row.querySelector('[data-zf="fee"]').value === "" ? null : Number(row.querySelector('[data-zf="fee"]').value)
    })).filter(z => z.name);
    DB.save(); toast("Tarifas de domicilio guardadas.");
  });

  document.getElementById("saveClub").addEventListener("click", () => {
    DB.settings.club.needed = Math.max(1, Number(document.getElementById("clubNeeded").value) || 10);
    DB.settings.club.reward = document.getElementById("clubReward").value.trim() || DB.settings.club.reward;
    DB.save(); toast("Configuración del Club guardada.");
  });

  document.getElementById("saveContact").addEventListener("click", () => {
    DB.settings.address = document.getElementById("setAddress").value.trim() || DB.settings.address;
    DB.settings.contact.whatsapp = document.getElementById("setWa").value.trim();
    DB.settings.contact.instagram = document.getElementById("setIg").value.trim();
    DB.settings.contact.facebook = document.getElementById("setFb").value.trim();
    DB.settings.contact.tiktok = document.getElementById("setTt").value.trim();
    DB.save(); toast("Contacto y redes guardados.");
  });

  document.getElementById("changePass").addEventListener("click", async () => {
    const user = adminSession();
    const adm = DB.state.admins.find(a => a.user === user);
    const oldP = document.getElementById("curPass").value;
    const newP = document.getElementById("newPass").value;
    if (!adm || !newP || newP.length < 6) { toast("La nueva contraseña debe tener al menos 6 caracteres.", "err"); return; }
    if (await hashPassword(oldP) !== adm.passHash) { toast("La contraseña actual no coincide.", "err"); return; }
    adm.passHash = await hashPassword(newP);
    DB.save(); document.getElementById("curPass").value = ""; document.getElementById("newPass").value = "";
    toast("Contraseña actualizada.");
  });

  document.getElementById("exportBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(DB.state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `lumina-backup-${todayISO()}.json`;
    a.click(); URL.revokeObjectURL(a.href);
  });

  document.getElementById("importFile").addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const data = JSON.parse(ev.target.result);
        if (!data || typeof data !== "object" || !data.services) throw new Error("Formato no válido");
        DB.state = Object.assign(DB.state, data);
        DB.save(); toast("Respaldo importado."); location.reload();
      } catch (err) { toast("No se pudo importar el archivo: " + err.message, "err"); }
    };
    reader.readAsText(f);
  });

  document.getElementById("resetBtn").addEventListener("click", () => {
    if (!confirm("¿Restablecer todos los datos de demo? Se borran citas, fotos y configuración guardada.")) return;
    DB.reset(); location.reload();
  });

  document.getElementById("addTestBtn").addEventListener("click", testFormModal);
}

AdmRender.clientas = renderClients;
AdmRender.opiniones = renderTests;
AdmRender.config = renderConfig;

document.addEventListener("DOMContentLoaded", bindConfig);
