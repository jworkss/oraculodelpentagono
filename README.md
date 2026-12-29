# 🔮 Oráculo del Pentágono — ¿A qué país atacaba EE. UU. cuando naciste?

Aplicación web interactiva construida con **Vite + React** que combina una estética satírica de **carta astral / horóscopo** con **datos históricos reales y verificados** sobre las intervenciones militares, bombardeos, invasiones y operaciones armadas de Estados Unidos entre **1898 y 2026**.

## ✨ Características principales

- **Cálculo por fecha, hora exacta y huso horario**: Convierte tu minuto de nacimiento a la hora oficial de Washington D. C. (Pentágono), determina el conflicto principal activo, todos los frentes simultáneos, el presidente en funciones en el Despacho Oval y tu **Ascendente Táctico** (12 casas según la hora).
- **Rigor histórico documentado**: Basado en reportes del *Congressional Research Service (CRS R42738)*, *Brown University "Costs of War"*, *National Security Archive* y *Airwars*.
- **Generador de imágenes HD en Canvas (sin dependencias externas frágiles)**:
  - **Formato Historia `9:16` (`1080×1920`)**: Ideal para Historias de Instagram, Estados de WhatsApp y Facebook Stories.
  - **Formato Publicación `4:5` (`1080×1350`)**: Ideal para Feed de Instagram y muro de Facebook.
  - Incluye automáticamente el **enlace de tu web** impreso al pie de la tarjeta para atraer tráfico orgánico.
- **Compartir directo en Redes Sociales**: Integración con Web Share API (adjunta el archivo PNG directamente en móviles hacia Instagram, WhatsApp y Facebook) y enlaces profundos (`?d=YYYY-MM-DD&t=HH:MM&tz=-3`).
- **Preparado para escalar y recolectar datos**: Capa modular en `src/services/telemetryStore.js` lista para conectar un endpoint propio (Supabase, Firebase o API REST) mediante `VITE_TELEMETRY_ENDPOINT`.

## 🚀 Desarrollo local

```bash
npm install
npm run dev
```

## 📦 Compilar y subir a GitHub Pages / Vercel / Netlify

```bash
npm run build
```

`vite.config.js` ya tiene configurado `base: './'`, por lo que la carpeta `dist/` funcionará tanto en un dominio raíz (`tudominio.com`) como en una subruta de GitHub Pages (`tuusuario.github.io/nombre-repo/`).

### Variables de entorno opcionales (`.env`)

```env
VITE_SITE_URL=https://tudominio.com
VITE_TELEMETRY_ENDPOINT=https://tu-api.com/eventos
```
