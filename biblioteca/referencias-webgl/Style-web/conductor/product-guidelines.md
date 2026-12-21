# Product Guidelines — VORTEX STUDIO

## Brand Voice & Tone
- **Voice:** Visionary, architectural, precise, and unhurried. Speak with structural authority—concise manifesto statements rather than marketing fluff.
- **Copy Style:** Pair stark geometric headlines with measured technical metadata (coordinates, structural efficiency metrics, project indices `01`–`05`). Avoid placeholder text or generic clichés.

## Visual & Color System
- **Obsidian Dark (`#0a0a0c` / `#0d0b14`):** Primary canvas for the Preloader, Hero shader backdrop, 3D Perspective Carousel, and Footer.
- **Architectural Stone (`#f4f3ef`):** High-contrast warm editorial light canvas for the Venetian-Blind Wipe, Kinetic Typography (`SHAPING` / `SPACE`), and Metrics/Data transition contrast.
- **Thermal & Spectral Accents:** Warm Amber (`#ff5e1a`) and Soft Lavender (`#b794f4`) driving the Three.js fluted-glass shader, active progress indicators, and interactive highlights.
- **Glassmorphism:** Frosted translucent backdrop (`backdrop-filter: blur(...)`) on the fixed top navigation bar once the user scrolls past the initial hero fold.

## Typography
- **Editorial Display Serif:** `Instrument Serif` (via Google Fonts) for dramatic architectural statements, masked headline lines, and section contrast.
- **Geometric Grotesk / Sans:** `Space Grotesk` or `Syne` + `Inter` (via Google Fonts) for technical labels, navigation links, `tabular-nums` counters (`00%`–`100%`, `01 / 05`, `$4.8B`, `98.6%`, `142`), and body copy.

## Motion & Scrollytelling UX Principles
- **Unified Scroll Clock:** Sync **Lenis** inertial scroll directly to **GSAP ScrollTrigger** (`lenis.on('scroll', ScrollTrigger.update)` and GSAP ticker) with zero competing scroll listeners.
- **GPU-First Animation:** Animate only GPU-composited properties (`transform`, `opacity`, `clip-path`) plus SVG `stroke-dashoffset` and WebGL uniforms.
- **Layout Pinning Safety:** Never apply `overflow: hidden` to `html`, `body`, or ancestors of pinned sections; use `overflow-x: clip` so `pin: true` holds seamlessly without jumps or blank gaps.
- **Interactive Affordance:** Subtle mouse-move refraction in the hero shader, clear bottom scroll cue, live carousel index tracking, and an accessible, responsive "Start a Project" inquiry modal with immediate validation and confirmation feedback.
