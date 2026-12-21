# Product Definition — VORTEX STUDIO

## Overview
**VORTEX STUDIO** is an Awwwards-level kinetic scrollytelling landing page for a futuristic architectural and spatial design studio. Designed to immerse prospective clients, cultural institutions, and design juries, the site blends real-time WebGL optics, choreographed scroll timelines, and editorial typography to showcase spatial engineering at landmark scale.

## Target Audience
- Architectural & real-estate visionaries commissioning flagship cultural, civic, or commercial spaces.
- Design directors, curators, and awards juries evaluating interactive craft and spatial storytelling.

## Core Experience & Sections
1. **Preloader Reveal:** Full-screen dark canvas (`#0a0a0c`) featuring a large `tabular-nums` counter animating from `00%` to `100%` over `1.8s`, followed by a `power4.inOut` upward slide/split revealing the Hero and triggering its headline entrance.
2. **Hero Section — Fluted-Glass WebGL Shader:** Full-viewport (`100vh`) Three.js fragment shader rendering vertical fluted/ribbed glass distortion over an organic shifting gradient (`#ff5e1a`, `#b794f4`, `#0d0b14`) with subtle mouse-move refraction. Includes a fixed navigation bar (`VORTEX`, `Vision`, `Works`, `Metrics`, `Contact`) that gains a frosted-glass backdrop on scroll, masked-line editorial serif/sans headline reveal, and a bottom scroll indicator.
3. **Stepped Venetian-Blind Section Wipe:** Scroll-scrubbed (`scrub: 1`) transition of 8–10 staggered horizontal bars of varying widths and offsets wiping smoothly from dark into the `#f4f3ef` editorial palette.
4. **Kinetic Typography + Inline Media Expansion:** Pinned light section (`pin: true`, `scrub: 1`, `end: "+=150%"`) centering `"SHAPING"` and `"SPACE"` around an expanding architectural image container (`0px` to `480px`, inner image scale `1.2` to `1.0`) backed by a scroll-drawn SVG `stroke-dashoffset` path.
5. **Pinned 3D Perspective Card Carousel:** Pinned dark section (`#0a0a0c`, `pin: true`, `scrub: 1`, `end: "+=300%"`) presenting 5 numbered editorial project cards (`01`–`05`) along a tilted 3D perspective arc (`perspective: 1200px`, `rotateY`, `translateZ`, `rotateZ`) with a live `01 / 05` progress indicator.
6. **Scroll-Scrubbed Metrics, Dense Bar Chart & Footer:** High-contrast data showcase with 3 animated counters (`$4.8B` Project Value, `98.6%` Structural Efficiency, `142` Global Landmarks), a 40+ vertical-line bar chart scrubbing upward in a wave pattern, and an editorial footer featuring a working "Start a Project" inquiry modal with live confirmation.

## Key Quality & Technical Goals
- Smooth inertial scrolling via **Lenis** synchronized directly with **GSAP + ScrollTrigger**.
- Strict layout safety (`overflow-x: clip` rather than `overflow: hidden` on `html`, `body`, or pin ancestors) so pinned sections hold without jumps or blank gaps.
- Verified zero-console-error execution across full-page scroll in the browser.
