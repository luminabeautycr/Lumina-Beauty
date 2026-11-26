/* ============================================================
   LÚMINA Beauty · data.js — Datos semilla (no se inventan
   precios: todos los precios inician vacíos para que la
   administradora los registre desde el panel).
   ============================================================ */

/* Hashes SHA-256 de contraseñas por defecto (cambiar en el panel).
   Salt: "lumina-beauty::v1::"  ·  ver README. */
const SEED_ADMINS = [
  { user: "lumina", name: "Administradora LÚMINA", passHash: "1d1db8a84e3f414757c36e15841d0dd3c86d1eb3156fee3d8b3563c373418a2c" },
  { user: "estilo", name: "Administradora Estilo", passHash: "8b40b93755f0ab4fa69b1398a30dd43bc6dd92f371c293cdb784453e290d4909" }
];

const SEED_SERVICES = [
  /* ---- LÚMINA NAILS ---- */
  { id: "nails-gel", cat: "nails", name: "Gel", price: null, durationMin: 90,
    desc: "Esmaltado en gel de larga duración, con acabado brillante y prolijo sobre uña natural.", active: true, order: 1 },
  { id: "nails-manicure", cat: "nails", name: "Manicure", price: null, durationMin: 45,
    desc: "Limado, cuidado de cutícula, hidratación y esmaltado clásico para manos impecables.", active: true, order: 2 },
  { id: "nails-pedicure", cat: "nails", name: "Pedicure", price: null, durationMin: 60,
    desc: "Cuidado completo de pies: limado, cutícula, exfoliación, hidratación y esmaltado prolijo.", active: true, order: 3 },
  { id: "nails-presson", cat: "nails", name: "Press on nails", price: null, durationMin: 60,
    desc: "Uñas posts a medida aplicadas con acabado profesional; diseños reutilizables según tu estilo.", active: true, order: 4 },
  { id: "nails-art", cat: "nails", name: "Nail art y diseños personalizados", price: null, durationMin: 50,
    desc: "Diseños únicos: detalles, brillos, texturas y tendencias creadas especialmente para ti.", active: true, order: 5 },
  { id: "nails-retiro", cat: "nails", name: "Retiro de uñas", price: null, durationMin: 25,
    desc: "Retiro seguro de gel, acrílico o press on sin dañar la uña natural, con nutrición final.", active: true, order: 6 },

  /* ---- LÚMINA BROWS ---- */
  { id: "brows-diseno", cat: "brows", name: "Diseño de cejas", price: null, durationMin: 30,
    desc: "Perfilado armonioso según la forma de tu rostro y tus cejas naturales, con asesoría de estilo.", active: true, order: 1 },
  { id: "brows-navajilla", cat: "brows", name: "Perfilado de cejas con navajilla", price: null, durationMin: 20,
    desc: "Definición precisa con navajilla para un contorno limpio y un trazo pulido.", active: true, order: 2 },
  { id: "brows-depilacion", cat: "brows", name: "Depilación únicamente con navajilla", price: null, durationMin: 20,
    desc: "Remoción de vellos alrededor de la ceja usando exclusivamente la técnica de navajilla.", active: true, order: 3 },
  { id: "brows-tinte", cat: "brows", name: "Tinte de cejas", price: null, durationMin: 25,
    desc: "Color uniforme y natural que aporta densidad y definición durante varias semanas.", active: true, order: 4 },

  /* ---- LÚMINA LASHES ---- */
  { id: "lashes-ext", cat: "lashes", name: "Extensiones de pestañas", price: null, durationMin: 95,
    desc: "Extensiones individuales con acabado natural o dramático, según el look que busques.", active: true, order: 1 },
  { id: "lashes-punto", cat: "lashes", name: "Colocación de pestañas de punto", price: null, durationMin: 45,
    desc: "Grupos en puntos estratégicos para abrir la mirada y dar expresión con suavidad.", active: true, order: 2 },
  { id: "lashes-limpieza", cat: "lashes", name: "Limpieza de pestañas", price: null, durationMin: 20,
    desc: "Limpieza profunda de pestañas naturales o extensiones para higiene, frescura y durabilidad.", active: true, order: 3 },
  { id: "lashes-retiro", cat: "lashes", name: "Retiro de extensiones de pestañas de punto", price: null, durationMin: 25,
    desc: "Retiro cuidadoso de extensiones con producto adecuado y acondicionamiento final de tus pestañas.", active: true, order: 4 }
];

/* Promociones base (borradores inactivos). La administradora define
   precios, condiciones e imágenes; no se inventan descuentos. */
const SEED_PROMOTIONS = [
  { id: "prom-navidad", season: "navidad", active: false, title: "Brillo de Navidad",
    desc: "Una temporada para regalarte brillo: prepara tu look de fiestas con nuestras técnicas favoritas.",
    conditions: "", validFrom: "", validTo: "", image: null },
  { id: "prom-sanvalentin", season: "sanvalentin", active: false, title: "Rosas y Glamour",
    desc: "Un detalle para tu mirada y tus manos en la fecha más romántica del año.",
    conditions: "", validFrom: "", validTo: "", image: null },
  { id: "prom-diamadre", season: "diamadre", active: false, title: "Mimo para Mamá",
    desc: "Sorprende con una sesión de belleza pensada para consentir a quien más quieres.",
    conditions: "", validFrom: "", validTo: "", image: null },
  { id: "prom-graduacion", season: "graduacion", active: false, title: "Look de Graduación",
    desc: "Luce impecable en tu celebración: uñas, cejas y pestañas listas para las fotos y la fiesta.",
    conditions: "", validFrom: "", validTo: "", image: null },
  { id: "prom-combo", season: "general", active: false, title: "Combos LÚMINA",
    desc: "Combina dos o más servicios y arma tu rutina de belleza completa.",
    conditions: "", validFrom: "", validTo: "", image: null }
];

const SEED_SETTINGS = {
  address: "Alajuelita, San José, Costa Rica",
  brandSlogan: "Belleza, estilo y actitud",
  hours: {
    mon: { open: "08:00", close: "18:00", closed: false },
    tue: { open: "08:00", close: "18:00", closed: false },
    wed: { open: "08:00", close: "18:00", closed: false },
    thu: { open: "08:00", close: "18:00", closed: false },
    fri: { open: "08:00", close: "18:00", closed: false },
    sat: { open: "08:00", close: "12:00", closed: false },
    sun: { open: "", close: "", closed: true }
  },
  slotStep: 30,
  visit: {
    /* null = "precio por cotizar"; no se inventan tarifas */
    baseFee: null,
    zones: []
  },
  club: { needed: 10, reward: "Una sesión de tu preferencia con un beneficio especial LÚMINA." },
  contact: { whatsapp: "", instagram: "", facebook: "", tiktok: "" },
  blockedDates: [],
  blockedSlots: []
};

const CATEGORIES = {
  nails:  { key: "nails",  label: "LÚMINA NAILS",  tag: "Uñas",  img: "assets/img/cat-nails.jpg"  },
  brows:  { key: "brows",  label: "LÚMINA BROWS",  tag: "Cejas",  img: "assets/img/cat-brows.jpg"  },
  lashes: { key: "lashes", label: "LÚMINA LASHES", tag: "Pestañas", img: "assets/img/cat-lashes.jpg" }
};

const SEASON_LABELS = {
  general: "General",
  navidad: "Navidad",
  sanvalentin: "San Valentín",
  diamadre: "Día de la Madre",
  graduacion: "Graduaciones"
};
