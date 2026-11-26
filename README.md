# LÚMINA Beauty — Sitio web y sistema de reservas

Sitio web profesional para **LÚMINA Beauty** (Alajuelita, San José, Costa Rica): uñas, cejas y pestañas con atención en casa y a domicilio. Eslogan: *“Belleza, estilo y actitud”*.

Sitio estático con **HTML + CSS + JavaScript puro** (sin frameworks ni compilación), listo para subir a **GitHub Pages**.

---

## 1. Estructura del proyecto

```
lumina-beauty/
├── index.html            # Inicio: hero, servicios, marca, galería, promos, opiniones, CTA
├── servicios.html        # Catálogo: NAILS / BROWS / LASHES con tarjetas y reserva
├── galeria.html          # Galería pública con filtros y lightbox
├── promociones.html      # Promociones y campañas por temporada
├── club.html             # Club LÚMINA: tarjeta digital de sellos
├── contacto.html         # Ubicación, horarios, WhatsApp y redes configurables
├── reservar.html         # Wizard de reservas de 5 pasos (sin cuenta obligatoria)
├── admin.html            # Panel privado de administración (acceso exclusivo)
├── css/
│   ├── base.css          # Identidad visual, tipografía, encabezado, pie
│   ├── components.css    # Tarjetas, formularios, wizard, galería, club, avisos
│   └── admin.css          # Diseño del panel privado
├── js/
│   ├── data.js            # Datos semilla (servicios, borradores de promociones)
│   ├── store.js           # Capa de datos (localStorage) y utilidades
│   ├── ui.js              # Encabezado, pie, iconos, navegación y avisos
│   ├── render.js          # Tarjetas reutilizables (promos, testimonios, galería)
│   ├── index.js · servicios.js · galeria.js · promociones.js · club.js · contacto.js
│   ├── disponibilidad.js  # Motor de horarios, solapamientos y duraciones
│   ├── reservar.js        # Flujo de solicitud de reserva
│   ├── admin.js           # Acceso, resumen, citas, calendario
│   ├── admin-sections.js  # Servicios, promociones, galería en el panel
│   └── admin-more.js      # Clientas/sellos, opiniones, configuración
└── assets/img/            # Imágenes editoriales de marca (no son trabajos reales)
```

## 2. Probar localmente

Abre `index.html` en el navegador (doble clic) o, mejor, sirve la carpeta:

```bash
cd lumina-beauty
python3 -m http.server 8080
# http://localhost:8080
```

## 3. Publicar en GitHub Pages

1. Crea un repositorio en GitHub (público o privado; Pages gratuito en cuentas adecuadas).
2. Sube **todo el contenido de la carpeta `lumina-beauty/`** en la raíz del repositorio (o en una carpeta `docs/`).
3. En el repositorio: **Settings → Pages → Source: Deploy from a branch → main (o master) → / (root)**.
4. Guarda y abre la URL que GitHub Pages asigna. No requiere build.

> Si el repo se llama `lumina-beauty`, la URL sería similar a `https://TU-USUARIO.github.io/lumina-beauty/`.

## 4. Panel administrativo (`admin.html`)

Acceso **privado para dos administradoras**. No hay registro público ni botón de creación de cuentas.

| Usuario inicial | Contraseña inicial |
| --- | --- |
| `lumina` | `Lumina#2026` |
| `estilo` | `Estilo#2026` |

**Cambia estas contraseñas desde `admin.html → Configuración → Seguridad`** después del primer ingreso.

Funciones del panel:

- **Resumen:** pendientes, confirmadas, completadas, clientas, ingresos estimados, servicios más solicitados.
- **Citas:** aceptar, rechazar, completar, confirmar anticipo, notas internas y detalle.
- **Calendario:** visualización mensual, bloqueo de días completos y franjas horarias.
- **Servicios:** agregar, editar, ocultar y eliminar; **precios y descripciones editables** (al iniciar no hay precios inventados: se muestran como *“Precio por cotizar”*).
- **Promociones:** crear campañas (Navidad, San Valentín, Día de la Madre, Graduaciones, general), con condiciones, vigencia e imagen.
- **Galería:** subir, editar pie y eliminar fotografías reales; se publican solas en la galería pública.
- **Clientas e historial:** registros por teléfono, sellos del Club, historial de citas y canje de recompensa.
- **Opiniones:** publicar, ocultar o eliminar testimonios.
- **Configuración:** horarios de atención, tarifas de domicilio, reglas del Club, WhatsApp y redes, respaldo (exportar/importar JSON) y cambio de contraseña.

### Horarios y reglas de reserva

- Lunes a viernes: **8:00 a. m. – 6:00 p. m.**
- Sábado: **8:00 a. m. – 12:00 m. d.**
- Domingo: **cerrado** (editable desde el panel).
- La clienta **no crea cuenta** para reservar.
- Solo se muestran horarios libres; las citas pendientes/confirmadas ocupan franja y no se solapan.
- Los servicios combinados ocupan la suma de sus duraciones de forma interna; ese tiempo no se muestra a la clienta.

## 5. Datos y alcance técnico (léalo antes de producción)

Esta versión estática guarda toda la información en **localStorage del navegador** (`localStorage`): citas, precios, fotos, promociones y sellos. Es funcional para demostración y operación en un único dispositivo, pero:

- Los datos **no se comparten entre varios equipos/navegadores**.
- Las fotos ocupan la cuota del navegador (≈5 MB recomendados por imagen pequeña).
- Las contraseñas se comparan en el navegador; **no debe exponerse como sistema de producción real sin backend**.

Para operación con varias administradoras y fotos abundantes, la estructura ya separa la capa de datos en `js/store.js`; conviene migrarla a **Firebase, Supabase o similar** (citas, usuarios, galería y sellos), conservando las pantallas tal como están. En el panel existe **Configuración → Respaldo → Exportar JSON** para no perder datos al migrar.

## 6. Contenido que deliberadamente NO se inventó

- **Precios:** inician vacíos; la administradora los registra en el panel.
- **Números de teléfono / WhatsApp y redes sociales:** ocultos hasta configurarse en el panel.
- **Fotografías de trabajos reales:** la galería espera las fotos subidas desde el panel; las imágenes de `assets/img/` son solo apoyo editorial de marca.
- **Testimonios:** inician vacíos y se administran desde el panel.

## 7. Identidad visual

- Paleta: beige, champagne, arena, lavanda suave y rosa suave (variables CSS en `css/base.css`).
- Tipografías: **Cormorant Garamond** (títulos) y **Jost** (texto), desde Google Fonts con respaldo local.
- Totalmente adaptable a móvil, tablet y escritorio; menú móvil intuitivo, animaciones sutiles y estados de carga/error en el flujo de reserva.
