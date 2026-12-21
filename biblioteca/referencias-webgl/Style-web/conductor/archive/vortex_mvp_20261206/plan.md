# Implementation Plan — VORTEX STUDIO (MVP)

## Phase 1: Foundation, HTML Structure, Design System & Hero Shader [checkpoint: c24b488]
- [x] Task: Initialize repository hygiene and zero-dependency Node test harness (c24b488)
  - [x] Create `.gitignore` covering `.env`, `node_modules`, `__pycache__`, `.venv`, and local artifacts
  - [x] Create `tests/vortex.test.js` using Node's built-in `node:test` runner to verify HTML structure, CSS layout safety (`overflow-x: clip`, no `overflow: hidden` on pin ancestors), and pure motion/math helpers
  - [x] Run initial tests to confirm Red phase
- [x] Task: Scaffold `index.html` and `styles.css` for all 6 sections and design tokens (c24b488)
  - [x] Author semantic `index.html` loading Google Fonts (`Instrument Serif`, `Space Grotesk`, `Inter`) and reliable CDN builds for Lenis, GSAP + ScrollTrigger, and Three.js, plus all 6 section landmarks and the "Start a Project" modal
  - [x] Author `styles.css` with `#0a0a0c`, `#0d0b14`, `#f4f3ef`, `#ff5e1a`, and `#b794f4` tokens, `tabular-nums`, frosted navbar states, masked headline wrappers, `perspective: 1200px` 3D carousel stage, and strict `overflow-x: clip` pin-safety rules
  - [x] Verify structural/CSS tests pass (Green phase)
- [x] Task: Implement Preloader Reveal & Hero Fluted-Glass WebGL Shader (`app.js`) (c24b488)
  - [x] Write unit tests for preloader counter formatting (`00%`–`100%`), shader uniform helpers, and Canvas 2D fallback calculation
  - [x] Implement Lenis + GSAP ScrollTrigger clock sync (`lenis.on('scroll', ScrollTrigger.update)` and `gsap.ticker`), `1.8s` preloader reveal (`power4.inOut`), frosted navbar scroll state, masked headline entrance, and Three.js vertical fluted-glass fragment shader with cursor refraction and 2D Canvas fallback
  - [x] Confirm unit tests pass and refactor for modularity
- [x] Task: Phase Verification & Checkpoint (Refer to workflow.md) (c24b488)

## Phase 2: Choreographed Scrollytelling Sections (Wipe, Kinetic Media & 3D Carousel) [checkpoint: 24abfea]
- [x] Task: Implement Stepped Venetian-Blind Wipe & Kinetic Inline Media Expansion (24abfea)
  - [x] Write unit tests for venetian bar stagger geometry and inline media / SVG stroke progress interpolation helpers
  - [x] Implement 8–10 staggered venetian-blind bars scrubbing (`scrub: 1`) into `#f4f3ef`, followed by the pinned (`+=150%`) `"SHAPING"` / `"SPACE"` expansion (`0px` → `480px`, image `1.2` → `1.0`) and scroll-drawn SVG `stroke-dashoffset` path
  - [x] Confirm unit tests pass
- [x] Task: Implement Pinned 3D Perspective Card Carousel (24abfea)
  - [x] Write unit tests for 3D arc transform calculations (`rotateY`, `translateZ`, `rotateZ`, opacity/focus) and `01 / 05` index formatting across 5 cards
  - [x] Implement dark `#0a0a0c` pinned section (`+=300%`, `scrub: 1`) animating 5 numbered Unsplash architectural cards (`01`–`05`) along the `perspective: 1200px` arc with live `01 / 05` progress indicator
  - [x] Confirm unit tests pass
- [x] Task: Phase Verification & Checkpoint (Refer to workflow.md) (24abfea)

## Phase 3: Metrics, Dense Bar Chart, Editorial Footer Modal & End-to-End Verification [checkpoint: 24abfea]
- [x] Task: Implement Scroll-Scrubbed Metrics & Dense 40+ Bar Wave Chart (24abfea)
  - [x] Write unit tests for counter formatting (`$4.8B`, `98.6%`, `142`) and 40+ bar wave height scrubbing functions
  - [x] Implement scroll-triggered counters and 40+ vertical bars scrubbing smoothly in a wave pattern tied to scroll progress
  - [x] Confirm unit tests pass
- [x] Task: Implement Editorial Footer & "Start a Project" Modal Dialog (24abfea)
  - [x] Write unit tests for project inquiry validation and state transitions
  - [x] Implement accessible modal open/close (button, Escape key, backdrop click), field validation, and live confirmation state
  - [x] Confirm full `node --test` suite passes
- [x] Task: Live Local Server & Built-In Browser Full-Scroll Verification (24abfea)
  - [x] Serve the app over a local HTTP server and open in the built-in browser
  - [x] Scroll slowly from top to bottom and verify: zero console errors, smooth fluted-glass WebGL shader, clean stepped wipe, both pinned sections holding without jumps or blank gaps, metrics/bar wave, and working "Start a Project" modal
- [x] Task: Phase Verification & Checkpoint (Refer to workflow.md) (24abfea)

## Phase: Review Fixes
- [x] Task: Apply review suggestions 6af3e8b
