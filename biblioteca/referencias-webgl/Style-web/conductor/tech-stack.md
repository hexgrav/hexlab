# Technology Stack — VORTEX STUDIO

## Core Architecture
- **Structure:** Multi-file static web application (`index.html`, `styles.css`, `app.js`) with zero build-step complexity for instant local serving and static deployment.
- **Markup:** Semantic HTML5 (`<!doctype html>`) with accessible landmarks, masked headline wrappers, inline SVG path geometry, and an accessible modal dialog.
- **Styling:** Modern CSS3 with CSS Custom Properties, Grid/Flexbox, `perspective: 1200px` 3D transforms, `backdrop-filter` glassmorphism, `font-variant-numeric: tabular-nums`, and `overflow-x: clip` (never `overflow: hidden` on pin ancestors).

## Motion, Scroll & WebGL (via CDN)
- **Smooth Scrolling:** **Lenis** (`lenis` via jsDelivr/unpkg CDN), synchronized frame-by-frame via `lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker`.
- **Choreography & Pinning:** **GSAP 3 + ScrollTrigger** (via CDN) for preloader timeline (`power4.inOut`), stepped venetian-blind wipes, pinned inline media expansion (`+=150%`), pinned 3D perspective carousel (`+=300%`), SVG `stroke-dashoffset` drawing, and scroll-scrubbed counters/bars.
- **WebGL Shader:** **Three.js** (via CDN) rendering a custom GLSL fragment shader for vertical fluted/ribbed glass refraction over an organic amber/lavender/obsidian gradient (`#ff5e1a`, `#b794f4`, `#0d0b14`), with an HTML5 2D Canvas fallback if WebGL is unavailable.

## Typography & Visual Assets
- **Fonts:** **Google Fonts** — `Instrument Serif` (editorial display), `Syne` / `Space Grotesk` (geometric display/UI), and `Inter` (body & technical metadata).
- **Imagery:** Curated high-contrast architectural photography from Unsplash.

## Local Serving, Testing & Deployment
- **Local Server:** Python (`python -m http.server`) or Node static server (`npx serve`).
- **Verification:** Automated structural/logic tests plus live built-in browser verification (full top-to-bottom scroll audit, pinned section stability, shader rendering, and zero console errors).
- **Deployment Target:** Any static host (Vercel, Netlify, Cloudflare Pages, or GitHub Pages).
