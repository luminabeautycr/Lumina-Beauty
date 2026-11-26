/* ============================================================
   LÚMINA Beauty · disponibilidad.js — Motor de horarios.
   Reglas: Lun–Vie 8:00–18:00 · Sáb 8:00–12:00 · Dom cerrado.
   Las citas combinadas ocupan la suma de sus duraciones de
   forma interna; esa suma no se muestra a la clienta.
   ============================================================ */

const Dispo = {

  min(t) { const [h, m] = t.split(":").map(Number); return h * 60 + m; },
  hm(min) { const h = String(Math.floor(min / 60)).padStart(2, "0"); const m = String(min % 60).padStart(2, "0"); return `${h}:${m}`; },

  hoursFor(iso) {
    const key = dowKey(iso);
    return DB.settings.hours[key] || { closed: true };
  },

  isClosedDate(iso) {
    const s = DB.settings;
    if (s.blockedDates.includes(iso)) return true;
    const h = this.hoursFor(iso);
    if (h.closed) return true;
    return false;
  },

  isPast(iso) {
    return iso < todayISO();
  },

  /* Intervalos que ya ocupan esa fecha (pendientes y confirmadas). */
  busyOn(iso) {
    const out = [];
    DB.bookings.forEach(b => {
      if (b.date !== iso) return;
      if (b.status === "pending" || b.status === "confirmed") {
        out.push({ start: this.min(b.start), end: this.min(b.end) || this.min(b.start) + 30, kind: "cita", ref: b.ref });
      }
    });
    (DB.settings.blockedSlots || []).forEach(bl => {
      if (bl.date === iso) out.push({ start: this.min(bl.start), end: this.min(bl.end), kind: "bloqueo" });
    });
    return out;
  },

  overlaps(s, e, list) {
    return list.some(b => s < b.end && e > b.start);
  },

  /* Devuelve los horarios del día con su estado. totalMin = suma
     de duraciones de los servicios elegidos (uso interno). */
  slots(iso, totalMin) {
    const h = this.hoursFor(iso);
    if (this.isClosedDate(iso)) return { closed: true, reason: this.isPast(iso) ? "pasado" : "cerrado", list: [] };
    const step = DB.settings.slotStep || 30;
    const open = this.min(h.open);
    const close = this.min(h.close);
    const busy = this.busyOn(iso);
    const list = [];
    for (let s = open; s + totalMin <= close; s += step) {
      const e = s + totalMin;
      list.push({ start: this.hm(s), end: this.hm(e), free: !this.overlaps(s, e, busy) });
    }
    return { closed: false, list };
  },

  /* Próximos días hábiles (para sugerencia rápida, 14 días). */
  nextOpenDays(n) {
    const out = [];
    const d = new Date();
    for (let i = 0; i < 60 && out.length < n; i++) {
      const cur = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
      const iso = toISODate(cur);
      if (!this.isClosedDate(iso) && !this.isPast(iso)) out.push(iso);
    }
    return out;
  },

  /* Resumen textual de horarios para página de contacto. */
  hoursSummary() {
    const h = DB.settings.hours;
    const row = (key, label) => {
      const d = h[key];
      if (d.closed) return `${label}: cerrado`;
      return `${label}: ${prettyTime(d.open)} – ${prettyTime(d.close)}`;
    };
    return [row("mon", "Lunes a viernes"), row("sat", "Sábado"), row("sun", "Domingo")];
  }
};
