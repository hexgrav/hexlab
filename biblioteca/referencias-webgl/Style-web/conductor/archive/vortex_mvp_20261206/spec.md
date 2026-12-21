# Specification — VORTEX STUDIO Scrollytelling Landing Page (MVP)

## Overview
Build an Awwwards-level kinetic scrollytelling landing page for **VORTEX STUDIO**, a futuristic architectural and spatial design studio. The application uses a clean three-file architecture (`index.html`, `styles.css`, `app.js`) powered by **Lenis**, **GSAP + ScrollTrigger**, and **Three.js** via reliable CDNs, pairing `Instrument Serif` editorial headlines with `Space Grotesk` and `Inter` (`tabular-nums`) technical typography.

## Functional Requirements

### 1. Preloader Reveal
- Full-screen dark overlay (`#0a0a0c`) locking scroll during initial load.
- Centered large `tabular-nums` percentage counter animating smoothly from `00%` to `100%` over `1.8s`.
- Upon reaching `100%`, split/slide the preloader upward using GSAP (`ease: "power4.inOut"`), unlock scroll, reveal the Hero section, and trigger the masked Hero headline entrance.

### 2. Hero Section — Fluted-Glass WebGL Shader
- Full-viewport (`100vh`) interactive canvas rendered via a **Three.js WebGL fragment shader** (with a high-FPS HTML5 2D Canvas fallback if WebGL is unavailable).
- Fragment shader simulates **vertical fluted/ribbed glass refraction** over a slow-moving organic gradient cycling between warm amber (`#ff5e1a`), soft lavender (`#b794f4`), and deep obsidian (`#0d0b14`).
- Subtle mouse-move parallax/refraction offset modulating glass ribs and light caustics smoothly.
- Fixed top navigation bar (`VORTEX`, `Vision`, `Works`, `Metrics`, `Contact`) with smooth-scroll anchor links via Lenis and a frosted-glass backdrop (`backdrop-filter: blur(...)`) that activates on scroll.
- Editorial display headline (`Instrument Serif` + `Space Grotesk`) revealed via masked line wrappers (`overflow: hidden` on each line), paired with a bottom scroll indicator.

### 3. Stepped Venetian-Blind Section Wipe
- Full-width transition bridge between the dark Hero and light Editorial section.
- Composed of 8–10 horizontal staggered bars of varying widths and offsets.
- Scrubbed smoothly on scroll (`scrub: 1`) via GSAP ScrollTrigger to wipe open and reveal the `#f4f3ef` editorial surface.

### 4. Kinetic Typography + Inline Media Expansion (Light Section)
- Light `#f4f3ef` section pinned via ScrollTrigger (`pin: true`, `scrub: 1`, `end: "+=150%"`).
- Centered massive single-line headline with `"SHAPING"` on the left and `"SPACE"` on the right, flanking a collapsed (`width: 0px`) high-contrast architectural image container.
- As the user scrolls, `"SHAPING"` slides left, `"SPACE"` slides right, and the inline media container smoothly expands to `480px` wide (responsive clamp on narrower viewports) while scaling its inner photo from `1.2` to `1.0`.
- Behind the headline, a sleek minimalist SVG architectural contour path draws across the canvas in sync with scroll (`stroke-dashoffset`).

### 5. Pinned 3D Perspective Card Carousel (Dark Section)
- Dark `#0a0a0c` section pinned via ScrollTrigger (`pin: true`, `scrub: 1`, `end: "+=300%"`).
- Renders 5 numbered editorial project cards (`01` through `05`), each displaying an index number, title, concise architectural description, and curated Unsplash photo.
- Animates cards along a tilted 3D perspective arc (`perspective: 1200px`, `rotateY`, `translateZ`, and subtle `rotateZ` curve) so the active card comes forward into crisp focus while adjacent cards recede along the arc.
- Displays a live `01 / 05` progress indicator updating dynamically as the user scrolls through the sequence.

### 6. Scroll-Scrubbed Metrics, Dense Bar Chart & Footer
- High-contrast data section featuring 3 scroll-triggered `tabular-nums` counters:
  - `$4.8B` — Project Value
  - `98.6%` — Structural Efficiency
  - `142` — Global Landmarks
- Beneath the metrics, a dense vertical-line bar chart (40+ thin vertical bars) whose bar heights scrub upward in a choreographed wave pattern tied to scroll progress.
- Bold editorial footer featuring a working **"Start a Project"** button that opens an accessible modal dialog with form validation and a live confirmation state (plus Escape/backdrop close handling).

## Non-Functional Requirements
- **Lenis + GSAP Sync:** Single unified scroll clock (`lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker.add(...)`, `gsap.ticker.lagSmoothing(0)`).
- **Layout & Pinning Safety:** Zero `overflow: hidden` on `html`, `body`, or any ancestor of pinned sections; use `overflow-x: clip` where horizontal clipping is required.
- **GPU Performance:** Animate only `transform`, `opacity`, `clip-path`, SVG `stroke-dashoffset`, and WebGL shader uniforms.
- **Code Style:** Adhere to `conductor/code_styleguides/general.md`, `html-css.md`, and `javascript.md`.
- **Clean Repo Hygiene:** Include `.gitignore` and zero hardcoded secrets or dead code.

## Acceptance Criteria
1. All 6 sections render in exact order with cohesive `#0a0a0c`, `#0d0b14`, `#f4f3ef`, `#ff5e1a`, and `#b794f4` styling and Google Fonts (`Instrument Serif`, `Space Grotesk`, `Inter`).
2. Preloader counts `00%` to `100%` in ~1.8s and slides upward to reveal the Hero without scroll jumps.
3. Three.js fluted-glass shader renders and responds to cursor movement (with Canvas fallback tested).
4. Both pinned sections (`Inline Media Expansion` and `3D Card Carousel`) hold cleanly during scroll without leaving blank gaps or jitter, and `01 / 05` updates accurately.
5. Metrics counters and 40+ dense vertical bars animate smoothly on scroll.
6. "Start a Project" modal opens, validates inputs, and displays a live confirmation state.
7. Node.js automated test suite passes and live built-in browser top-to-bottom scroll audit completes with **zero console errors**.

## Out of Scope
- Backend form persistence or external email API integration (modal confirmation runs client-side).
- Multi-page routing or CMS integration.
