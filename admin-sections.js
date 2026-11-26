/* ============================================================
   LÚMINA Beauty · admin-sections.js
   Servicios · Promociones · Galería (administración)
   ============================================================ */

/* ---------------- Servicios ---------------- */
function renderServices() {
  const wrap = document.getElementById("servicesTable");
  const rows = DB.services.map(s => `
    <tr>
      <td><strong>${s.name}</strong><div class="sub">${s.desc.slice(0, 60)}${s.desc.length > 60 ? "…" : ""}</div></td>
      <td>${CATEGORIES[s.cat]?.label || s.cat}</td>
      <td><input type="number" min="5" step="5" value="${s.durationMin || ""}" data-f="durationMin" data-id="${s.id}" class="af-input" style="width:84px;padding:.4rem .6rem;border:1px solid var(--adm-line);border-radius:10px"></td>
      <td><input type="number" min="0" step="500" value="${s.price ?? ""}" data-f="price" data-id="${s.id}" placeholder="Por cotizar" style="width:110px;padding:.4rem .6rem;border:1px solid var(--adm-line);border-radius:10px"></td>
      <td><label class="switch"><input type="checkbox" data-f="active" data-id="${s.id}" ${s.active ? "checked" : ""}> Visible</label></td>
      <td><div class="row-actions">
        <button class="abtn abtn--sm" data-svc-edit="${s.id}">Editar</button>
        <button class="abtn abtn--danger abtn--sm" data-svc-del="${s.id}">Eliminar</button>
      </div></td>
    </tr>`).join("");
  wrap.innerHTML = `<thead><tr>
    <th style="width:30%">Servicio</th><th style="width:16%">Categoría</th><th style="width:12%">Minutos</th>
    <th style="width:14%">Precio (₡)</th><th style="width:12%">Visible</th><th style="width:16%">Acciones</th>
  </tr></thead><tbody>${rows}</tbody>`;

  wrap.querySelectorAll("input[data-f]").forEach(inp => {
    inp.addEventListener("change", () => {
      const s = findService(inp.dataset.id); if (!s) return;
      const f = inp.dataset.f;
      if (f === "active") s.active = inp.checked;
      else if (f === "price") s.price = inp.value === "" ? null : Number(inp.value);
      else s[f] = Number(inp.value) || 0;
      DB.save(); toast("Servicio actualizado.");
    });
  });
  wrap.querySelectorAll("[data-svc-edit]").forEach(b => b.addEventListener("click", () => serviceFormModal(findService(b.dataset.svcEdit))));
  wrap.querySelectorAll("[data-svc-del]").forEach(b => b.addEventListener("click", () => {
    const s = findService(b.dataset.svcDel);
    if (!confirm(`¿Eliminar "${s.name}"? Esta acción no se puede deshacer.`)) return;
    DB.services = DB.services.filter(x => x.id !== s.id);
    DB.save(); renderServices(); toast("Servicio eliminado.");
  }));
}

function serviceFormModal(s) {
  const isNew = !s;
  s = s || { id: DB.uid("svc"), cat: "nails", name: "", desc: "", durationMin: 45, price: null, active: true, order: DB.services.length + 1 };
  openModal(isNew ? "Nuevo servicio" : "Editar servicio", `
    <div class="afield"><label>Nombre</label><input id="svName" value="${s.name}"></div>
    <div class="afield-row">
      <div class="afield"><label>Categoría</label>
        <select id="svCat">${Object.values(CATEGORIES).map(c => `<option value="${c.key}" ${c.key === s.cat ? "selected" : ""}>${c.label}</option>`).join("")}</select>
      </div>
      <div class="afield"><label>Duración (minutos, uso interno)</label><input type="number" id="svDur" min="5" step="5" value="${s.durationMin}"></div>
    </div>
    <div class="afield"><label>Descripción</label><textarea id="svDesc">${s.desc}</textarea></div>
    <div class="afield-row">
      <div class="afield"><label>Precio en colones (vacío = por cotizar)</label><input type="number" id="svPrice" min="0" step="500" value="${s.price ?? ""}"></div>
      <div class="afield"><label>Estado</label><select id="svActive"><option value="1" ${s.active ? "selected" : ""}>Visible</option><option value="0" ${s.active ? "" : "selected"}>Oculto</option></select></div>
    </div>
    <div style="display:flex;gap:.6rem;justify-content:flex-end;margin-top:1rem">
      <button class="abtn" onclick="closeModal()">Cancelar</button>
      <button class="abtn abtn--primary" id="svSave">Guardar servicio</button>
    </div>`);
  document.getElementById("svSave").addEventListener("click", () => {
    s.name = document.getElementById("svName").value.trim();
    s.cat = document.getElementById("svCat").value;
    s.durationMin = Number(document.getElementById("svDur").value) || 30;
    s.desc = document.getElementById("svDesc").value.trim();
    s.price = document.getElementById("svPrice").value === "" ? null : Number(document.getElementById("svPrice").value);
    s.active = document.getElementById("svActive").value === "1";
    if (isNew) DB.services.push(s);
    DB.save(); closeModal(); renderServices(); toast("Servicio guardado.");
  });
}

/* ---------------- Promociones ---------------- */
function renderPromos() {
  const wrap = document.getElementById("promoAdminList");
  if (!DB.promotions.length) { wrap.innerHTML = `<p class="admin-empty">Sin promociones todavía.</p>`; return; }
  wrap.innerHTML = DB.promotions.map(p => `
    <div class="panel" style="margin-bottom:1rem;padding:1.2rem 1.4rem">
      <div style="display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;align-items:center">
        <div>
          <strong>${p.title}</strong> <span class="badge badge--season">${SEASON_LABELS[p.season] || p.season}</span>
          <div class="sub" style="color:var(--adm-muted);font-size:.84rem">${p.desc || "Sin descripción"} · Vigencia: ${dateRangeText(p)}</div>
        </div>
        <div class="row-actions">
          <label class="switch"><input type="checkbox" data-promo-active="${p.id}" ${p.active ? "checked" : ""}> ${p.active ? "Publicada" : "Borrador"}</label>
          <button class="abtn abtn--sm" data-promo-edit="${p.id}">Editar</button>
          <button class="abtn abtn--danger abtn--sm" data-promo-del="${p.id}">Eliminar</button>
        </div>
      </div>
    </div>`).join("");
  wrap.querySelectorAll("[data-promo-active]").forEach(c => c.addEventListener("change", () => {
    const p = DB.promotions.find(x => x.id === c.dataset.promoActive);
    p.active = c.checked; DB.save(); toast(c.checked ? "Promoción publicada." : "Promoción guardada como borrador.");
  }));
  wrap.querySelectorAll("[data-promo-edit]").forEach(b => b.addEventListener("click", () => promoFormModal(DB.promotions.find(p => p.id === b.dataset.promoEdit))));
  wrap.querySelectorAll("[data-promo-del]").forEach(b => b.addEventListener("click", () => {
    if (!confirm("¿Eliminar esta promoción?")) return;
    DB.promotions = DB.promotions.filter(x => x.id !== b.dataset.promoDel);
    DB.save(); renderPromos();
  }));
}

function promoFormModal(p) {
  const isNew = !p;
  p = p || { id: DB.uid("promo"), season: "general", title: "", desc: "", conditions: "", validFrom: "", validTo: "", image: null, active: false };
  openModal(isNew ? "Nueva promoción" : "Editar promoción", `
    <div class="afield"><label>Título</label><input id="prTitle" value="${p.title}"></div>
    <div class="afield-row">
      <div class="afield"><label>Temporada</label>
        <select id="prSeason">${Object.entries(SEASON_LABELS).map(([k, v]) => `<option value="${k}" ${k === p.season ? "selected" : ""}>${v}</option>`).join("")}</select>
      </div>
      <div class="afield"><label>Estado</label><select id="prActive"><option value="1" ${p.active ? "selected" : ""}>Publicada</option><option value="0" ${p.active ? "" : "selected"}>Borrador</option></select></div>
    </div>
    <div class="afield"><label>Descripción</label><textarea id="prDesc">${p.desc}</textarea></div>
    <div class="afield"><label>Condiciones (texto visible en la tarjeta)</label><textarea id="prCond">${p.conditions}</textarea></div>
    <div class="afield-row">
      <div class="afield"><label>Vigencia desde</label><input type="date" id="prFrom" value="${p.validFrom}"></div>
      <div class="afield"><label>Vigencia hasta</label><input type="date" id="prTo" value="${p.validTo}"></div>
    </div>
    <div class="afield"><label>Imagen de la promoción (opcional)</label><input type="file" id="prImg" accept="image/*">
      ${p.image ? `<div class="sub" style="color:var(--adm-muted);font-size:.82rem">Imagen actual cargada.</div>` : ""}</div>
    <div style="display:flex;gap:.6rem;justify-content:flex-end;margin-top:1rem">
      <button class="abtn" onclick="closeModal()">Cancelar</button>
      <button class="abtn abtn--primary" id="prSave">Guardar promoción</button>
    </div>`);
  let newImage = p.image;
  document.getElementById("prImg").addEventListener("change", e => {
    const f = e.target.files[0]; if (!f) return;
    const reader = new FileReader();
    reader.onload = ev => { newImage = ev.target.result; };
    reader.readAsDataURL(f);
  });
  document.getElementById("prSave").addEventListener("click", () => {
    p.title = document.getElementById("prTitle").value.trim() || "Promoción sin título";
    p.season = document.getElementById("prSeason").value;
    p.desc = document.getElementById("prDesc").value.trim();
    p.conditions = document.getElementById("prCond").value.trim();
    p.validFrom = document.getElementById("prFrom").value;
    p.validTo = document.getElementById("prTo").value;
    p.active = document.getElementById("prActive").value === "1";
    p.image = newImage;
    if (isNew) DB.promotions.push(p);
    DB.save(); closeModal(); renderPromos(); toast("Promoción guardada.");
  });
}

/* ---------------- Galería administrativa ---------------- */
function renderAdminGallery() {
  const wrap = document.getElementById("admGalGrid");
  if (!DB.gallery.length) { wrap.innerHTML = `<p class="admin-empty">Aún no hay fotos. Sube las primeras fotografías de trabajos reales.</p>`; return; }
  wrap.innerHTML = DB.gallery.map(g => `
    <div class="adm-gal-item">
      <img src="${g.src}" alt="${g.caption || "Trabajo"}">
      <div class="meta">
        <div>${CATEGORIES[g.cat]?.tag || g.cat} · ${new Date(g.createdAt).toLocaleDateString("es-CR")}</div>
        <input class="cap" data-g="${g.id}" value="${g.caption || ""}" placeholder="Pie de foto" style="width:100%;margin-top:.4rem;padding:.3rem .5rem;border:1px solid var(--adm-line);border-radius:8px;font-size:.8rem">
      </div>
      <div class="acts">
        <button class="abtn abtn--danger abtn--sm" data-gal-del="${g.id}">Eliminar</button>
      </div>
    </div>`).join("");
  wrap.querySelectorAll("input.cap").forEach(inp => inp.addEventListener("change", () => {
    const g = DB.gallery.find(x => x.id === inp.dataset.g);
    if (g) { g.caption = inp.value.trim(); DB.save(); }
  }));
  wrap.querySelectorAll("[data-gal-del]").forEach(b => b.addEventListener("click", () => {
    if (!confirm("¿Eliminar esta fotografía de la galería?")) return;
    DB.gallery = DB.gallery.filter(x => x.id !== b.dataset.galDel);
    DB.save(); renderAdminGallery(); toast("Foto eliminada.");
  }));
}

function handleGalleryFiles(files) {
  const cat = document.getElementById("galCat").value;
  Array.from(files).forEach(f => {
    const reader = new FileReader();
    reader.onload = ev => {
      DB.gallery.push({ id: DB.uid("gal"), cat, src: ev.target.result, caption: f.name.replace(/\.[^.]+$/, ""), createdAt: new Date().toISOString() });
      DB.save(); renderAdminGallery();
    };
    reader.readAsDataURL(f);
  });
  toast("Imagen añadida a la galería.");
}

AdmRender.servicios = renderServices;
AdmRender.promociones = renderPromos;
AdmRender.galeria = renderAdminGallery;

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("addServiceBtn").addEventListener("click", () => serviceFormModal(null));
  document.getElementById("addPromoBtn").addEventListener("click", () => promoFormModal(null));
  document.getElementById("galFile").addEventListener("change", e => handleGalleryFiles(e.target.files));
});
