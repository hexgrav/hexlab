<div align="center">

# 🌹 Humble Rose

### Premium restaurant landing — *slow fire, seasonality, land*

Mediterranean botanical cuisine — fictional restaurant. Demo of an Awwwards-tier motion stack.

[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?style=for-the-badge&logo=greensock&logoColor=white)](https://gsap.com/)
[![Lenis](https://img.shields.io/badge/Lenis-1.1-000000?style=for-the-badge)](https://lenis.darkroom.engineering/)
[![SplitType](https://img.shields.io/badge/SplitType-0.3-FF6B35?style=for-the-badge)](https://github.com/lukePeavey/SplitType)
[![three.js](https://img.shields.io/badge/three.js-0.169-000000?style=for-the-badge&logo=three.js&logoColor=white)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

</div>

---

## 📸 Preview

![Humble Rose hero](humble_rose_render_v3.png)

> Hero pinned con SplitType reveal word-by-word + parallax wordmark + WebGL floating petals.

## ✨ Features

- 🌬️ **Smooth scroll** — Lenis 1.1 sincronizado con GSAP ticker + ScrollTrigger.update.
- ✍️ **Text reveal** — SplitType word-by-word con resize-revert seguro.
- 🎬 **Pinned scroll sections** — "Manifesto" (3 paneles: Seasonality, Land, Slow Fire) anclado scroll.
- 🌸 **WebGL petals** — three.js 0.169, geometría custom, desactivado en `prefers-reduced-motion`.
- 📖 **Menu hover previews** — imágenes Unsplash on hover.
- 📅 **Reserva 72h** — form con `mailto:` placeholder (production: integrar Resy/OpenTable).
- 🎨 **Chef bio** — SVG stroke-dashoffset animation.
- 🖼️ **Gallery 6 tiles** — stagger reveal, grid responsive.
- 🔆 **mix-blend-mode header** — cream text legible sobre cualquier fondo scroll.
- ♿ **AAA accesible** — skip-link, contraste AAA, semantic HTML, `aria-hidden` canvas decorativas, ARIA labels.

## 🎨 Palette

| Color | Hex | Uso |
|---|---|---|
| 🟫 Brown | `#3D2817` | Texto base, divisores principales |
| 🟧 Blush | `#E8B4A8` | Acentos cálidos, hover states |
| 🟩 Sage | `#B2AC88` | Botánico, secciones manifesto |
| 🟨 Brass | `#C9A876` | Headings grandes, dividers especiales |
| ⬜ Cream | `#FAF5EE` | Fondo, navegación |

**Typography:** EB Garamond (serif display + body) + Space Grotesk (sans, nav + tags). Fluid scale `clamp(0.75rem, ..., 11rem)`.

## 🛠️ Stack

```
Build      Vite 5.4 (manual chunks: three, gsap)
Animation  GSAP 3.12 (timeline + ScrollTrigger)
Scroll     Lenis 1.1
Text       SplitType 0.3
WebGL      three.js 0.169
Fonts      EB Garamond + Space Grotesk (Google Fonts)
```

## 🚀 Local dev

```bash
npm install
npm run dev      # http://localhost:5173 (auto-open)
npm run build    # → dist/ with sourcemaps
npm run preview  # serve dist/
```

## 📁 Project structure

```
src/
├── main.js              entry — Lenis bridge + 7 section modules
├── styles/              CSS layers (reset → tokens → fonts → base → sections)
├── lib/
│   ├── lenisBridge.js   Lenis + GSAP ticker sync
│   ├── motion.js        prefers-reduced-motion gate
│   └── splitReveal.js   SplitType wrapper + resize-revert
├── sections/            hero, manifesto, menu, chef, gallery, reservations, footer
└── three/               petalScene.js + petalGeometry.js
```

## 🖼️ Images

Default: Unsplash URLs as placeholders. For production:

1. Download images locally to `public/images/`.
2. Convert to `.webp` (≤250 KB, max 1600px wide).
3. Replace URLs in `src/sections/*.js`.

## 📅 Reservations

`mailto:` placeholder. For production wire to Resy / OpenTable / SevenRooms or custom backend.

## ♿ Accessibility

- `prefers-reduced-motion` disables Lenis + ScrollTrigger + petal animation entirely.
- AAA contrast brown/cream; brass restricted to dividers and big headings.
- Skip-link as first tab stop.
- Decorative canvas `aria-hidden="true"`.

## 📦 Deploy

Netlify-ready. `netlify.toml` config present in source. Build command: `npm run build`. Publish dir: `dist`.

## 🎨 Renders

| Version | Render |
|---|---|
| V1 | `humble_rose_render.png` |
| V2 | `humble_rose_render_v2.png` |
| V3 (current) | `humble_rose_render_v3.png` |
| Netlify live | `netlify_live_render.png` |

## 📜 Licenses

- Code: MIT (see [LICENSE](LICENSE))
- Space Grotesk + EB Garamond: SIL OFL
- Unsplash images: Unsplash License (commercial OK, attribution not required)

---

<div align="center">
  Crafted with 🌹 by <a href="https://github.com/Aiwe83">@Aiwe83</a>
</div>

## Versionado

Cada commit crea un tag anotado `Vn` (V1, V2 …) y una entrada en
[`CHANGELOG.md`](CHANGELOG.md) con los cambios de esa versión.

```bash
git checkout V1   # o V2, V3…
```
