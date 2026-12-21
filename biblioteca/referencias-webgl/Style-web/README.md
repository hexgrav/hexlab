# VORTEX STUDIO

An Awwwards-level kinetic scrollytelling landing page for **VORTEX STUDIO**, a futuristic architectural and spatial design studio. Built with a zero-bundler three-file web architecture (`index.html`, `styles.css`, `app.js`) powered by **Lenis**, **GSAP + ScrollTrigger**, and **Three.js**.

## Experience & 6 Choreographed Sections

1. **Preloader Reveal:** Full-screen obsidian preloader (`#0a0a0c`) with a `tabular-nums` counter animating from `00%` to `100%` over `1.8s`, sliding upward (`power4.inOut`) to reveal the Hero.
2. **Hero — Fluted-Glass WebGL Shader:** Full-viewport (`100vh`) Three.js GLSL fragment shader creating vertical fluted-glass refraction over an organic shifting gradient (`#ff5e1a`, `#b794f4`, `#0d0b14`) with smoothed cursor parallax and an HTML5 2D Canvas fallback.
3. **Stepped Venetian-Blind Wipe:** Scroll-scrubbed transition (`scrub: 1`) of 10 staggered horizontal bars sweeping from dark into `#f4f3ef`.
4. **Kinetic Typography + Inline Media Expansion:** Pinned (`+=150%`, `scrub: 1`) light editorial section where `"SHAPING"` and `"SPACE"` part around an expanding architectural image (`0px` → `480px`, `scale(1.2)` → `scale(1.0)`) backed by a scroll-drawn SVG `stroke-dashoffset` contour.
5. **Pinned 3D Perspective Card Carousel:** Pinned (`+=300%`, `scrub: 1`) dark Spatial Archive featuring 5 numbered cards (`01`–`05`) moving along a tilted `perspective: 1200px` 3D arc with a live `01 / 05` progress counter.
6. **Scroll-Scrubbed Metrics, Dense Bar Chart & Footer:** Animated counters (`$4.8B`, `98.6%`, `142`), a 48-bar harmonic wave chart tied to scroll progress, and an editorial footer with an accessible **"Start a Project"** commission modal and live confirmation state.

## Tech Stack

- **Core:** Semantic HTML5, Modern CSS3 (`overflow-x: clip`, `perspective: 1200px`, `tabular-nums`, `backdrop-filter`), ES6+ Modules
- **Motion & Graphics (CDN):** Lenis `1.1.20`, GSAP + ScrollTrigger `3.12.7`, Three.js `0.158.0`
- **Typography:** Google Fonts (`Instrument Serif`, `Space Grotesk`, `Inter`)
- **Tests:** Zero-dependency Node.js test suite (`node --test tests/vortex.test.js`)

## Local Setup & Verification

```bash
# Run unit & layout-safety tests
node --test tests/vortex.test.js

# Serve locally on port 8091
python -m http.server 8091
```

Open `http://localhost:8091` in your browser.

## Deploy Static Site

Because the project has no build step and uses standard relative paths, it deploys directly to any static host:

- **GitHub Pages:** In your repository **Settings → Pages**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, then save. (`.nojekyll` is already included.)
- **Vercel / Netlify / Cloudflare Pages:** Import the `Style-web` repository with no build command and output directory set to `.` (root).
