/**
 * VORTEX STUDIO — Scrollytelling Engine & Pure Choreography Helpers.
 * Adheres to Google JS Style Guide: ES module named exports, single quotes.
 */

const FLUTED_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FLUTED_FRAGMENT_SHADER = `
  precision highp float;

  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;

  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 4; i++) {
      v += amp * noise(p);
      p *= 2.02;
      amp *= 0.5;
    }
    return v;
  }

  vec3 sampleOrganicGradient(vec2 uv, float t, vec2 pointer) {
    vec3 obsidian = vec3(0.051, 0.043, 0.078);
    vec3 amber = vec3(1.0, 0.369, 0.102);
    vec3 lavender = vec3(0.718, 0.580, 0.957);

    vec2 flowUv = uv * 1.45 + pointer * 0.18;
    float n1 = fbm(flowUv + vec2(t * 0.07, -t * 0.05));
    float n2 = fbm(flowUv * 1.6 - vec2(t * 0.06, t * 0.08) + n1 * 0.7);

    float amberMask = smoothstep(0.32, 0.78, n1 + pointer.x * 0.08);
    float lavMask = smoothstep(0.38, 0.82, n2 - pointer.y * 0.08);

    vec3 col = mix(obsidian, amber, amberMask * 0.92);
    col = mix(col, lavender, lavMask * 0.68);
    return col;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    float ribCount = mix(22.0, 44.0, clamp(aspect / 2.0, 0.0, 1.0));

    float ribCoord = uv.x * ribCount + uMouse.x * 1.4;
    float ribCell = fract(ribCoord) - 0.5;
    float ribNormal = sin(ribCell * 3.14159265);
    float refraction = ribNormal * 0.032 + uMouse.x * 0.012;

    vec2 refractedR = vec2(uv.x + refraction * 1.15, uv.y + uMouse.y * 0.02);
    vec2 refractedG = vec2(uv.x + refraction * 1.00, uv.y + uMouse.y * 0.02);
    vec2 refractedB = vec2(uv.x + refraction * 0.85, uv.y + uMouse.y * 0.02);

    float r = sampleOrganicGradient(refractedR, uTime, uMouse).r;
    float g = sampleOrganicGradient(refractedG, uTime, uMouse).g;
    float b = sampleOrganicGradient(refractedB, uTime, uMouse).b;
    vec3 color = vec3(r, g, b);

    float edgeHighlight = pow(1.0 - abs(ribCell * 2.0), 4.0) * 0.08;
    float caustic = smoothstep(0.75, 1.0, abs(ribNormal)) * 0.05;
    color += vec3(edgeHighlight + caustic);

    float grain = (hash(uv * uResolution + fract(uTime)) - 0.5) * 0.028;
    color += grain;

    gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
  }
`;

const DENSE_BAR_COUNT = 48;

/**
 * Formats a numeric percentage (0..100) into a zero-padded string like '07%'.
 * @param {number} value Percentage value.
 * @return {string} Formatted percentage label.
 */
function formatPreloaderPercent(value) {
  const clamped = Math.max(0, Math.min(100, Math.round(value)));
  return `${String(clamped).padStart(2, '0')}%`;
}

/**
 * Maps normalized viewport pointer coordinates [0..1] into signed [-1..1]
 * shader refraction coordinates.
 * @param {number} normX Horizontal ratio from 0 to 1.
 * @param {number} normY Vertical ratio from 0 to 1.
 * @return {{x: number, y: number}} Signed pointer coordinates.
 */
function computeRefractionTarget(normX, normY) {
  const clamp = (n) => Math.max(-1, Math.min(1, n));
  return {
    x: clamp((normX - 0.5) * 2),
    y: clamp((0.5 - normY) * 2),
  };
}

/**
 * Computes responsive target width (up to 480px) for the inline media expansion.
 * @param {number} viewportWidth Current viewport width in pixels.
 * @return {number} Target media width in pixels.
 */
function computeInlineMediaTargetWidth(viewportWidth) {
  if (viewportWidth >= 1024) {
    return 480;
  }
  if (viewportWidth >= 768) {
    return Math.min(480, Math.round(viewportWidth * 0.42));
  }
  return Math.max(220, Math.min(340, viewportWidth - 48));
}

/**
 * Computes SVG stroke-dashoffset for a given path length and scroll progress.
 * @param {number} pathLength Total length of the SVG path.
 * @param {number} progress Normalized scroll progress [0..1].
 * @return {number} Computed stroke-dashoffset.
 */
function computeStrokeDashOffset(pathLength, progress) {
  const clamped = Math.max(0, Math.min(1, progress));
  return Number((pathLength * (1 - clamped)).toFixed(2));
}

/**
 * Computes 3D perspective arc transforms for a carousel card at normalized progress.
 * @param {number} cardIndex Zero-based card index.
 * @param {number} progress Normalized carousel scroll progress [0..1].
 * @param {number} totalCards Total card count.
 * @param {number} viewportWidth Current viewport width in pixels.
 * @return {{
 *   x: number,
 *   y: number,
 *   z: number,
 *   rotateY: number,
 *   rotateZ: number,
 *   scale: number,
 *   opacity: number,
 *   zIndex: number
 * }} Transform parameters.
 */
function computeCarouselCardTransform(
    cardIndex,
    progress,
    totalCards,
    viewportWidth
) {
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const activeFloat = clampedProgress * Math.max(0, totalCards - 1);
  const offset = cardIndex - activeFloat;
  const absOffset = Math.abs(offset);
  const spacing = Math.min(410, Math.max(230, viewportWidth * 0.31));

  return {
    x: Math.round(offset * spacing),
    y: Math.round(absOffset * 26),
    z: Math.round(60 - absOffset * 230),
    rotateY: Math.max(-60, Math.min(60, Number((offset * -26).toFixed(2)))),
    rotateZ: Number((offset * 3.5).toFixed(2)),
    scale: Number(Math.max(0.74, 1 - absOffset * 0.08).toFixed(3)),
    opacity: Number(Math.max(0.14, Math.min(1, 1 - absOffset * 0.36)).toFixed(3)),
    zIndex: Math.round(100 - absOffset * 20),
  };
}

/**
 * Formats the live carousel progress counter (e.g. '01 / 05').
 * @param {number} progress Normalized carousel scroll progress [0..1].
 * @param {number} totalCards Total card count.
 * @return {string} Formatted counter string.
 */
function formatCarouselProgress(progress, totalCards) {
  const clamped = Math.max(0, Math.min(1, progress));
  const activeIndex = Math.min(
      totalCards,
      Math.max(1, Math.round(clamped * (totalCards - 1)) + 1)
  );
  return `${String(activeIndex).padStart(2, '0')} / ${String(totalCards).padStart(2, '0')}`;
}

/**
 * Formats an animated metric number with prefix, fixed decimals, and suffix.
 * @param {number} value Current animated value.
 * @param {number} decimals Decimal precision.
 * @param {string} prefix Leading symbol (e.g. '$').
 * @param {string} suffix Trailing symbol (e.g. 'B', '%').
 * @return {string} Formatted display metric.
 */
function formatMetricValue(value, decimals, prefix, suffix) {
  return `${prefix}${value.toFixed(decimals)}${suffix}`;
}

/**
 * Computes vertical bar scaleY [0.08..1] in a multi-harmonic wave pattern
 * tied to scroll progress.
 * @param {number} barIndex Zero-based bar index.
 * @param {number} totalBars Total number of bars.
 * @param {number} progress Normalized scroll progress [0..1].
 * @return {number} ScaleY value between 0.08 and 1.
 */
function computeWaveBarScale(barIndex, totalBars, progress) {
  const clamped = Math.max(0, Math.min(1, progress));
  const ratio = barIndex / Math.max(1, totalBars - 1);
  const waveDelay = ratio * 0.45;
  const localProgress = Math.max(0, Math.min(1, (clamped - waveDelay) / 0.55));
  const eased = 1 - Math.pow(1 - localProgress, 2.2);

  const primaryWave = 0.5 + 0.32 * Math.sin(ratio * Math.PI * 3.2 - 0.6);
  const secondaryHarmonic = 0.14 * Math.cos(ratio * Math.PI * 9.0);
  const peakHeight = Math.max(0.24, Math.min(0.98, primaryWave + secondaryHarmonic));

  return Number((0.08 + (peakHeight - 0.08) * eased).toFixed(3));
}

/**
 * Validates fields for the "Start a Project" commission brief modal.
 * @param {{name: string, email: string, brief: string}} payload Form input values.
 * @return {{valid: boolean, error: string}} Validation outcome.
 */
function validateProjectBrief(payload) {
  const name = (payload.name || '').trim();
  const email = (payload.email || '').trim();
  const brief = (payload.brief || '').trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (name.length < 2) {
    return {valid: false, error: 'Please enter your name or studio contact.'};
  }
  if (!emailPattern.test(email)) {
    return {valid: false, error: 'Please enter a valid work email address.'};
  }
  if (brief.length < 8) {
    return {
      valid: false,
      error: 'Please share a brief note on site location or scale.',
    };
  }
  return {valid: true, error: ''};
}

/**
 * Initializes the fallback 2D Canvas fluted-glass gradient when WebGL is absent.
 * @param {HTMLCanvasElement} canvas Target hero canvas.
 * @param {{x: number, y: number}} pointerState Shared smoothed pointer vector.
 * @return {function(): void} Cleanup callback.
 */
function initCanvasFallback(canvas, pointerState) {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return () => {};
  }

  let rafId = 0;
  const start = performance.now();

  const resize = () => {
    canvas.width = canvas.clientWidth || window.innerWidth;
    canvas.height = canvas.clientHeight || window.innerHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  const render = (now) => {
    const t = (now - start) * 0.001;
    const w = canvas.width;
    const h = canvas.height;
    const grad = ctx.createLinearGradient(
        w * (0.2 + pointerState.x * 0.1),
        0,
        w * (0.8 + Math.sin(t * 0.3) * 0.15),
        h
    );
    grad.addColorStop(0, '#0d0b14');
    grad.addColorStop(0.45, '#ff5e1a');
    grad.addColorStop(0.78, '#b794f4');
    grad.addColorStop(1, '#0d0b14');

    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const ribs = 36;
    const ribWidth = w / ribs;
    for (let i = 0; i < ribs; i++) {
      const x = i * ribWidth;
      const alpha = 0.05 + 0.04 * Math.sin(i * 0.7 + t + pointerState.x * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
      ctx.fillRect(x, 0, 2, h);
    }
    rafId = window.requestAnimationFrame(render);
  };

  rafId = window.requestAnimationFrame(render);
  return () => {
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
  };
}

/**
 * Initializes the Three.js WebGL fluted-glass hero background with mouse refraction.
 * @param {HTMLCanvasElement} canvas Hero canvas element.
 * @return {function(): void} Cleanup callback.
 */
function initHeroShader(canvas) {
  if (!canvas) {
    return () => {};
  }

  const pointerTarget = {x: 0, y: 0};
  const pointerCurrent = {x: 0, y: 0};

  const handlePointerMove = (event) => {
    const next = computeRefractionTarget(
        event.clientX / Math.max(window.innerWidth, 1),
        event.clientY / Math.max(window.innerHeight, 1)
    );
    pointerTarget.x = next.x;
    pointerTarget.y = next.y;
  };
  window.addEventListener('pointermove', handlePointerMove, {passive: true});

  if (typeof window.THREE === 'undefined') {
    const cleanupFallback = initCanvasFallback(canvas, pointerCurrent);
    return () => {
      cleanupFallback();
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }

  let renderer;
  try {
    renderer = new window.THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
  } catch (err) {
    const cleanupFallback = initCanvasFallback(canvas, pointerCurrent);
    return () => {
      cleanupFallback();
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }

  const THREE = window.THREE;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  const uniforms = {
    uTime: {value: 0},
    uResolution: {value: new THREE.Vector2(window.innerWidth, window.innerHeight)},
    uMouse: {value: new THREE.Vector2(0, 0)},
  };

  const geometry = new THREE.PlaneGeometry(2, 2);
  const material = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: FLUTED_VERTEX_SHADER,
    fragmentShader: FLUTED_FRAGMENT_SHADER,
    depthWrite: false,
    depthTest: false,
  });

  const mesh = new THREE.Mesh(geometry, material);
  scene.add(mesh);

  const handleResize = () => {
    const width = canvas.clientWidth || window.innerWidth;
    const height = canvas.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    uniforms.uResolution.value.set(width, height);
  };
  handleResize();
  window.addEventListener('resize', handleResize);

  let rafId = 0;
  const startTime = performance.now();

  const animate = (now) => {
    uniforms.uTime.value = (now - startTime) * 0.001;
    pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.06;
    pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.06;
    uniforms.uMouse.value.set(pointerCurrent.x, pointerCurrent.y);
    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(animate);
  };
  rafId = window.requestAnimationFrame(animate);

  return () => {
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('resize', handleResize);
    window.removeEventListener('pointermove', handlePointerMove);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
  };
}

/**
 * Animates the preloader from 00% to 100% over 1.8s, slides upward,
 * and triggers the masked Hero line reveal.
 * @param {?object} lenis Active Lenis instance.
 */
function initPreloader(lenis) {
  const preloader = document.getElementById('preloader');
  const counterEl = document.getElementById('preloader-counter');
  const barEl = document.getElementById('preloader-bar');
  const heroLines = document.querySelectorAll('.hero-title .line-inner');
  const heroExtras = document.querySelectorAll('.hero-eyebrow, .hero-footer-row');

  if (!preloader || typeof window.gsap === 'undefined') {
    if (preloader) {
      preloader.style.display = 'none';
    }
    return;
  }

  const gsap = window.gsap;
  if (lenis) {
    lenis.stop();
  }

  gsap.set(heroLines, {yPercent: 110});
  gsap.set(heroExtras, {opacity: 0, y: 18});

  const progressObj = {val: 0};
  const tl = gsap.timeline({
    onComplete: () => {
      preloader.style.display = 'none';
      if (lenis) {
        lenis.start();
      }
      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
    },
  });

  tl.to(progressObj, {
    val: 100,
    duration: 1.8,
    ease: 'power2.inOut',
    onUpdate: () => {
      if (counterEl) {
        counterEl.textContent = formatPreloaderPercent(progressObj.val);
      }
      if (barEl) {
        barEl.style.transform = `scaleX(${progressObj.val / 100})`;
      }
    },
  })
  .to(preloader, {
    yPercent: -100,
    duration: 0.95,
    ease: 'power4.inOut',
  })
  .to(
    heroLines,
    {
      yPercent: 0,
      duration: 1.0,
      stagger: 0.12,
      ease: 'power4.out',
    },
    '-=0.45'
  )
  .to(
    heroExtras,
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    },
    '-=0.65'
  );
}

/**
 * Sets up Lenis smooth scroll synced with GSAP ScrollTrigger and top navbar glass state.
 * @return {?object} Lenis instance if loaded.
 */
function initScrollSystem() {
  const nav = document.getElementById('site-nav');
  let lenis = null;

  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  if (typeof window.Lenis !== 'undefined') {
    lenis = new window.Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    if (typeof window.ScrollTrigger !== 'undefined') {
      lenis.on('scroll', window.ScrollTrigger.update);
    }

    if (typeof window.gsap !== 'undefined') {
      window.gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      window.gsap.ticker.lagSmoothing(0);
    }
  }

  const updateNavBackdrop = (scrollY) => {
    if (!nav) {
      return;
    }
    if (scrollY > 40) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  };

  if (lenis) {
    lenis.on('scroll', ({scroll}) => {
      updateNavBackdrop(scroll);
    });
  } else {
    window.addEventListener(
        'scroll',
        () => updateNavBackdrop(window.scrollY),
        {passive: true}
    );
  }

  const anchorLinks = document.querySelectorAll('[data-scroll-to]');
  for (const link of anchorLinks) {
    link.addEventListener('click', (event) => {
      const targetSelector = link.getAttribute('data-scroll-to');
      if (!targetSelector) {
        return;
      }
      const target = document.querySelector(targetSelector);
      if (!target) {
        return;
      }
      event.preventDefault();
      if (lenis) {
        lenis.scrollTo(target, {offset: 0});
      } else {
        target.scrollIntoView({behavior: 'smooth'});
      }
    });
  }

  return lenis;
}

/**
 * Section 3: Choreographs the 10 staggered venetian-blind transition bars
 * scrubbing smoothly from dark into #f4f3ef.
 */
function initWipeTransition() {
  const section = document.getElementById('wipe-transition');
  const bars = document.querySelectorAll('#wipe-bars .wipe-bar');
  if (!section || !bars.length || typeof window.gsap === 'undefined') {
    return;
  }

  const gsap = window.gsap;
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 92%',
      end: 'bottom 32%',
      scrub: 1,
    },
  });

  bars.forEach((bar, index) => {
    const startWidth = Number(bar.getAttribute('data-width') || 90) / 100;
    const offset = Number(bar.getAttribute('data-offset') || 0);
    const origin = index % 2 === 0 ? 'left center' : 'right center';

    gsap.set(bar, {
      scaleX: 0,
      xPercent: index % 2 === 0 ? offset * 0.45 : -offset * 0.45,
      transformOrigin: origin,
    });

    tl.to(
      bar,
      {
        scaleX: startWidth,
        duration: 0.45,
        ease: 'power2.out',
      },
      index * 0.045
    ).to(
      bar,
      {
        scaleX: 1,
        xPercent: 0,
        duration: 0.35,
        ease: 'none',
      },
      index * 0.045 + 0.32
    );
  });
}

/**
 * Section 4: Pins the light editorial section, expands the inline architectural
 * image between SHAPING and SPACE, and draws the SVG path with scroll.
 */
function initKineticSection() {
  const section = document.getElementById('kinetic-section');
  const mediaWrap = document.getElementById('inline-media');
  const mediaImg = document.getElementById('inline-media-img');
  const wordLeft = document.getElementById('kinetic-word-left');
  const wordRight = document.getElementById('kinetic-word-right');
  const svgPath = document.getElementById('kinetic-svg-path');

  if (!section || !mediaWrap || typeof window.gsap === 'undefined') {
    return;
  }

  const gsap = window.gsap;
  let pathLength = 1600;
  if (svgPath && typeof svgPath.getTotalLength === 'function') {
    pathLength = svgPath.getTotalLength();
    svgPath.style.strokeDasharray = `${pathLength}`;
    svgPath.style.strokeDashoffset = `${pathLength}`;
  }

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: '+=150%',
      pin: true,
      scrub: 1,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });

  tl.fromTo(
    mediaWrap,
    {width: 0},
    {
      width: () => computeInlineMediaTargetWidth(window.innerWidth),
      ease: 'none',
      duration: 1,
    },
    0
  );

  if (mediaImg) {
    tl.fromTo(
      mediaImg,
      {scale: 1.2},
      {scale: 1.0, ease: 'none', duration: 1},
      0
    );
  }

  if (wordLeft) {
    tl.to(wordLeft, {x: -22, ease: 'none', duration: 1}, 0);
  }
  if (wordRight) {
    tl.to(wordRight, {x: 22, ease: 'none', duration: 1}, 0);
  }

  if (svgPath) {
    const strokeState = {progress: 0};
    tl.to(
      strokeState,
      {
        progress: 1,
        ease: 'none',
        duration: 1,
        onUpdate: () => {
          svgPath.style.strokeDashoffset = String(
              computeStrokeDashOffset(pathLength, strokeState.progress)
          );
        },
      },
      0
    );
  }
}

/**
 * Section 5: Pins the dark Spatial Archive carousel and animates 5 numbered cards
 * along a tilted 3D perspective arc while updating the 01 / 05 indicator.
 */
function initCarouselSection() {
  const section = document.getElementById('carousel-section');
  const cards = Array.from(document.querySelectorAll('#carousel-stage .project-card'));
  const counterEl = document.getElementById('carousel-counter');
  const fillEl = document.getElementById('carousel-progress-fill');

  if (
    !section ||
    !cards.length ||
    typeof window.gsap === 'undefined' ||
    typeof window.ScrollTrigger === 'undefined'
  ) {
    return;
  }

  const gsap = window.gsap;
  const applyProgress = (progress) => {
    const viewportWidth = window.innerWidth;
    for (let i = 0; i < cards.length; i++) {
      const t = computeCarouselCardTransform(
          i,
          progress,
          cards.length,
          viewportWidth
      );
      gsap.set(cards[i], {
        xPercent: -50,
        yPercent: -50,
        x: t.x,
        y: t.y,
        z: t.z,
        rotationY: t.rotateY,
        rotationZ: t.rotateZ,
        scale: t.scale,
        opacity: t.opacity,
        zIndex: t.zIndex,
        transformPerspective: 1200,
        force3D: true,
      });
    }

    if (counterEl) {
      counterEl.textContent = formatCarouselProgress(progress, cards.length);
    }
    if (fillEl) {
      fillEl.style.transform = `scaleX(${0.2 + progress * 0.8})`;
    }
  };

  applyProgress(0);

  window.ScrollTrigger.create({
    trigger: section,
    start: 'top top',
    end: '+=300%',
    pin: true,
    scrub: 1,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => applyProgress(self.progress),
    onRefresh: (self) => applyProgress(self.progress),
  });
}

/**
 * Section 6: Animates the 3 scroll-triggered counters and scrubs 48 dense
 * vertical bars in a wave pattern tied to scroll progress.
 */
function initMetricsAndChart() {
  const counterEls = document.querySelectorAll('[data-counter]');
  const chartEl = document.getElementById('dense-bar-chart');

  if (
    typeof window.gsap === 'undefined' ||
    typeof window.ScrollTrigger === 'undefined'
  ) {
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (counterEls.length) {
    ScrollTrigger.create({
      trigger: '.metrics-grid',
      start: 'top 82%',
      once: true,
      onEnter: () => {
        for (const el of counterEls) {
          const target = Number(el.getAttribute('data-target') || 0);
          const decimals = Number(el.getAttribute('data-decimals') || 0);
          const prefix = el.getAttribute('data-prefix') || '';
          const suffix = el.getAttribute('data-suffix') || '';
          const state = {val: 0};

          gsap.to(state, {
            val: target,
            duration: 1.5,
            ease: 'power3.out',
            onUpdate: () => {
              el.textContent = formatMetricValue(
                  state.val,
                  decimals,
                  prefix,
                  suffix
              );
            },
          });
        }
      },
    });
  }

  if (chartEl) {
    if (!chartEl.children.length) {
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < DENSE_BAR_COUNT; i++) {
        const bar = document.createElement('span');
        bar.className = 'dense-bar';
        fragment.appendChild(bar);
      }
      chartEl.appendChild(fragment);
    }

    const bars = Array.from(chartEl.children);
    const applyWave = (progress) => {
      for (let i = 0; i < bars.length; i++) {
        const scaleY = computeWaveBarScale(i, bars.length, progress);
        bars[i].style.transform = `scaleY(${scaleY})`;
      }
    };

    applyWave(0);

    ScrollTrigger.create({
      trigger: chartEl,
      start: 'top 92%',
      end: 'top 28%',
      scrub: 1,
      onUpdate: (self) => applyWave(self.progress),
      onRefresh: (self) => applyWave(self.progress),
    });
  }
}

/**
 * Sets up the accessible "Start a Project" footer modal dialog and confirmation.
 * @param {?object} lenis Active Lenis instance.
 */
function initProjectModal(lenis) {
  const modal = document.getElementById('project-modal');
  const openBtn = document.getElementById('open-project-modal');
  const closeBtn = document.getElementById('close-project-modal');
  const form = document.getElementById('project-form');
  const errorEl = document.getElementById('form-error');
  const confirmationEl = document.getElementById('modal-confirmation');
  const summaryEl = document.getElementById('confirmation-summary');
  const doneBtn = document.getElementById('confirmation-done');
  const nameInput = document.getElementById('client-name');

  if (!modal || !openBtn || !form) {
    return;
  }

  const openModal = () => {
    modal.hidden = false;
    if (lenis) {
      lenis.stop();
    }
    if (nameInput) {
      nameInput.focus();
    }
  };

  const closeModal = () => {
    modal.hidden = true;
    if (lenis) {
      lenis.start();
    }
    if (confirmationEl && !confirmationEl.hidden) {
      confirmationEl.hidden = true;
      form.hidden = false;
      form.reset();
    }
    if (errorEl) {
      errorEl.hidden = true;
      errorEl.textContent = '';
    }
    openBtn.focus();
  };

  openBtn.addEventListener('click', openModal);
  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }
  if (doneBtn) {
    doneBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const payload = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      typology: String(formData.get('typology') || 'Cultural Pavilion'),
      brief: String(formData.get('brief') || ''),
    };

    const result = validateProjectBrief(payload);
    if (!result.valid) {
      if (errorEl) {
        errorEl.textContent = result.error;
        errorEl.hidden = false;
      }
      return;
    }

    if (errorEl) {
      errorEl.hidden = true;
      errorEl.textContent = '';
    }

    const referenceCode = `VX-${String(Date.now()).slice(-4)}`;
    if (summaryEl) {
      summaryEl.textContent = `Reference ${referenceCode} logged for ${payload.name.trim()} (${payload.typology}). Our Milan & Zurich partners will respond to ${payload.email.trim()} within 24 hours.`;
    }
    form.hidden = true;
    if (confirmationEl) {
      confirmationEl.hidden = false;
    }
  });
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', () => {
    const heroCanvas = document.getElementById('hero-canvas');
    const cleanupShader = initHeroShader(heroCanvas);
    const lenis = initScrollSystem();
    const gsapContext = typeof window.gsap !== 'undefined'
      ? window.gsap.context(() => {
          initWipeTransition();
          initKineticSection();
          initCarouselSection();
          initMetricsAndChart();
        })
      : null;
    initProjectModal(lenis);
    initPreloader(lenis);

    window.addEventListener('load', () => {
      if (window.ScrollTrigger) {
        window.ScrollTrigger.refresh();
      }
    });

    window.addEventListener(
        'pagehide',
        () => {
          cleanupShader();
          if (gsapContext) {
            gsapContext.revert();
          }
          if (lenis && typeof lenis.destroy === 'function') {
            lenis.destroy();
          }
        },
        {once: true}
    );
  });
}

export {
  computeCarouselCardTransform,
  computeInlineMediaTargetWidth,
  computeRefractionTarget,
  computeStrokeDashOffset,
  computeWaveBarScale,
  formatCarouselProgress,
  formatMetricValue,
  formatPreloaderPercent,
  initHeroShader,
  validateProjectBrief,
};
