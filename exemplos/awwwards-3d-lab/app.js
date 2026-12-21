/* ==========================================================================
   VETOR° — Lab 3D Awwwards
   Acervo e execução: CRIADOR HEX E VETOR (menocare-ui-kit)
   --------------------------------------------------------------------------
   1 herói: matéria viva em GLSL (simplex noise + Fresnel) reagindo a tempo,
   ponteiro, toque e scroll. 1 motor de scroll: Lenis + GSAP ScrollTrigger.
   Reduced-motion: quadro fixo, sem loop, sem scrub. Sem WebGL: pôster CSS.
   ========================================================================== */

import * as THREE from 'three';
import Lenis from './vendor/lenis.mjs';

const root = document.documentElement;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasHover = window.matchMedia('(hover: hover)').matches;
const hasGSAP = typeof window.gsap !== 'undefined';

if (hasGSAP) {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  gsap.defaults({ overwrite: 'auto' });
}

/* --------------------------------------------------------------------------
   1. Loader + entrada do hero (só com movimento permitido)
   -------------------------------------------------------------------------- */
const loader = document.getElementById('loader');
const loaderNum = document.getElementById('loader-num');
const loaderBar = document.getElementById('loader-bar');

function playIntro() {
  if (reduceMotion || !hasGSAP) {
    if (loader) loader.style.display = 'none';
    root.classList.add('is-ready');
    return Promise.resolve();
  }
  const spans = gsap.utils.toArray('.hero__title .line > span');
  const chrome = gsap.utils.toArray('.hero .eyebrow, .hero__lead, .hero__cta, .hero__hud, .hero__scroll');
  gsap.set(spans, { yPercent: 118 });
  gsap.set(chrome, { autoAlpha: 0, y: 18 });

  return new Promise((resolve) => {
    const count = { v: 0 };
    gsap.to(count, {
      v: 100,
      duration: 1.15,
      ease: 'power2.inOut',
      onUpdate: () => {
        if (loaderNum) loaderNum.textContent = String(Math.round(count.v)).padStart(3, '0');
        if (loaderBar) loaderBar.style.transform = `scaleX(${count.v / 100})`;
      },
      onComplete: () => {
        root.classList.add('is-ready');
        const tl = gsap.timeline({ onComplete: resolve });
        tl.to(loader, { yPercent: -100, duration: 0.95, ease: 'expo.inOut' }, 0)
          .set(loader, { display: 'none' })
          .to(spans, { yPercent: 0, duration: 1.35, stagger: 0.1, ease: 'expo.out' }, 0.35)
          .to(chrome, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.06, ease: 'power3.out' }, 0.7);
      },
    });
  });
}

/* --------------------------------------------------------------------------
   2. WebGL: matéria viva (Three.js + shaders GLSL)
   -------------------------------------------------------------------------- */
const VERT = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  uniform float uPulse;

  varying vec3 vNormal;
  varying vec3 vView;
  varying float vNoise;

  // Simplex noise 3D (Ashima Arts / Stefan Gustavson, MIT)
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }

  // FBM de 3 oitavas: detalhe grande + médio + fino
  float fbm(vec3 p) {
    return snoise(p) * 0.62 + snoise(p * 2.07 + 7.1) * 0.27 + snoise(p * 4.13 - 3.3) * 0.11;
  }

  // Deslocamento ao longo da normal: respiração (tempo) + energia (ponteiro) + pulso (toque)
  float displace(vec3 p) {
    float breathe = fbm(p * 1.15 + vec3(0.0, uTime * 0.24, uTime * 0.06));
    float pulse = uPulse * 0.28 * exp(-dot(p, p) * 0.75);
    return breathe * (0.25 + uAmp * 0.16) + pulse;
  }

  void main() {
    vec3 n = normalize(normal);
    vec3 t = normalize(cross(n, abs(n.y) < 0.98 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0)));
    vec3 b = normalize(cross(n, t));
    float e = 0.075;

    vec3 q0 = position + n * displace(position);
    vec3 q1 = position + t * e + n * displace(position + t * e);
    vec3 q2 = position + b * e + n * displace(position + b * e);

    // Normal recalculada pelos vizinhos (mantém a luz coerente com o deslocamento)
    vec3 nNew = normalize(cross(q1 - q0, q2 - q0));
    if (dot(nNew, n) < 0.0) nNew = -nNew;

    vec4 mv = modelViewMatrix * vec4(q0, 1.0);
    vNormal = normalize(normalMatrix * nNew);
    vView = -mv.xyz;
    vNoise = displace(position);
    gl_Position = projectionMatrix * mv;
  }
`;

const FRAG = /* glsl */ `
  uniform vec3 uAccent;
  uniform vec3 uBone;
  uniform vec3 uInk;

  varying vec3 vNormal;
  varying vec3 vView;
  varying float vNoise;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vView);
    float ndv = clamp(dot(N, V), 0.0, 1.0);
    float fres = pow(1.0 - ndv, 2.6);

    vec3 L1 = normalize(vec3(0.55, 0.85, 0.65));   // luz-chave (topo direita)
    vec3 L2 = normalize(vec3(-0.8, -0.35, 0.35));  // luz de recorte (baixo esquerda)
    float d1 = max(dot(N, L1), 0.0);
    float d2 = max(dot(N, L2), 0.0);
    vec3 H = normalize(L1 + V);
    float spec = pow(max(dot(N, H), 0.0), 56.0);

    // Base: tinta escura -> acento onde o ruído sobe (veios de magma)
    vec3 base = mix(uInk * 0.5, uAccent, smoothstep(0.02, 0.46, vNoise));
    vec3 col = base * (0.22 + d1 * 0.95) + uAccent * d2 * 0.34;
    col += uBone * spec * 0.5;

    // Fresnel: borda incandescente + brilho ósseo no limite
    col = mix(col, uAccent, fres * 0.8);
    col += uBone * pow(fres, 4.0) * 0.4;

    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

const state = {
  time: 0,
  amp: 0,
  pulse: 0,
  px: 0,
  py: 0,
  tx: 0,
  ty: 0,
  lastMove: 0,
  camZ: 6.4,
  objX: 1.2,
  objY: 0.1,
  baseX: 1.2,
  baseY: 0.1,
  baseZ: 6.4,
  scrollRot: 0,
  scrollTilt: 0,
};

function initGL() {
  const canvas = document.getElementById('gl');
  const hero = document.getElementById('hero');
  if (!canvas || !hero) return null;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    return null;
  }
  if (!renderer.getContext()) return null;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
  camera.position.set(0, 0, state.camZ);

  const uniforms = {
    uTime: { value: 0 },
    uAmp: { value: 0 },
    uPulse: { value: 0 },
    uAccent: { value: new THREE.Color('#ff5a1f') },
    uBone: { value: new THREE.Color('#efeae0') },
    uInk: { value: new THREE.Color('#07070a') },
  };

  const geometry = new THREE.IcosahedronGeometry(1.28, 44);
  const material = new THREE.ShaderMaterial({
    vertexShader: VERT,
    fragmentShader: FRAG,
    uniforms,
  });
  const matter = new THREE.Mesh(geometry, material);
  matter.frustumCulled = false;

  // Poeira orbital: 900 pontos em casca esférica (profundidade barata)
  const COUNT = 900;
  const positions = new Float32Array(COUNT * 3);
  for (let i = 0; i < COUNT; i++) {
    const r = 2.15 + Math.random() * 3.4;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
    positions[i * 3 + 2] = r * Math.cos(phi);
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const dustMat = new THREE.PointsMaterial({
    color: new THREE.Color('#efeae0'),
    size: 0.022,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  dust.frustumCulled = false;

  const world = new THREE.Group();
  world.add(matter, dust);
  scene.add(world);

  /* Layout responsivo da câmera: no mobile o objeto sobe e centraliza */
  function layout() {
    const w = hero.clientWidth || window.innerWidth;
    const h = hero.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const narrow = w / h < 0.85;
    state.baseZ = narrow ? 13.6 : w / h < 1.25 ? 7.6 : 6.4;
    state.baseX = narrow ? 0.0 : w / h < 1.25 ? 0.55 : 1.3;
    state.baseY = narrow ? 2.38 : 0.12;
  }
  layout();

  function resize() {
    layout();
    if (reduceMotion) renderer.render(scene, camera);
  }
  let resizeRaf = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(resize);
  });

  /* Loop com pausa: fora da tela ou aba oculta não renderiza */
  let heroVisible = true;
  let pageVisible = !document.hidden;
  let rafId = 0;
  let running = false;
  let last = performance.now();

  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;

    const idle = now - state.lastMove > 140;
    state.amp += ((idle ? 0 : state.amp) - state.amp) * 0.08;
    state.pulse *= 0.94;
    state.tx += (state.px - state.tx) * 0.06;
    state.ty += (state.py - state.ty) * 0.06;
    state.time += dt * (1 + state.amp * 2.2);

    uniforms.uTime.value = state.time;
    uniforms.uAmp.value = state.amp;
    uniforms.uPulse.value = state.pulse;

    matter.position.set(
      state.objX + state.tx * 0.14,
      state.objY - state.ty * 0.1,
      0
    );
    world.rotation.y = state.time * 0.11 + state.tx * 0.55 + state.scrollRot;
    world.rotation.x = -state.ty * 0.28 + state.scrollTilt;
    dust.rotation.y = -state.time * 0.03;
    camera.position.z = state.camZ;
    camera.position.x = state.tx * 0.22;
    camera.position.y = -state.ty * 0.14;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(frame);
  }

  function sync() {
    const should = heroVisible && pageVisible && !reduceMotion;
    if (should && !running) {
      running = true;
      last = performance.now();
      rafId = requestAnimationFrame(frame);
    } else if (!should && running) {
      running = false;
      cancelAnimationFrame(rafId);
    }
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      heroVisible = entries[0].isIntersecting;
      sync();
    }, { threshold: 0.02 }).observe(hero);
  }
  document.addEventListener('visibilitychange', () => {
    pageVisible = !document.hidden;
    sync();
  });

  /* Ponteiro: posição + energia (amp) */
  hero.addEventListener('pointermove', (e) => {
    if (reduceMotion) return;
    const r = hero.getBoundingClientRect();
    state.px = ((e.clientX - r.left) / r.width) * 2 - 1;
    state.py = ((e.clientY - r.top) / r.height) * 2 - 1;
    state.lastMove = performance.now();
    state.amp = Math.min(1, state.amp + 0.22);
  }, { passive: true });

  /* Toque/clique perturba a matéria (spell ligado a ação real) */
  hero.addEventListener('pointerdown', (e) => {
    if (reduceMotion) return;
    if (e.target.closest('a, button')) return;
    state.pulse = 1;
  });

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    root.classList.remove('gl-ready');
    root.classList.add('no-webgl');
    running = false;
    cancelAnimationFrame(rafId);
  });

  /* Reduced-motion: um único quadro bonito, sem loop e sem scrub */
  if (reduceMotion) {
    state.time = 0.9;
    uniforms.uTime.value = state.time;
    matter.position.set(state.baseX, state.baseY, 0);
    world.rotation.set(0.25, 0.5, 0);
    camera.position.set(0, 0, state.baseZ);
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  } else {
    state.camZ = state.baseZ;
    state.objX = state.baseX;
    state.objY = state.baseY;
    sync();
  }

  return {
    state,
    layout,
    renderOnce: () => renderer.render(scene, camera),
    dispose: () => {
      running = false;
      cancelAnimationFrame(rafId);
      geometry.dispose(); material.dispose(); dustGeo.dispose(); dustMat.dispose();
      renderer.dispose();
    },
  };
}

/* --------------------------------------------------------------------------
   3. Scroll, revelações e microinterações (GSAP)
   -------------------------------------------------------------------------- */
function initMotion(gl) {
  if (!hasGSAP) return;

  // Lenis entra como módulo ES: o build UMD (lenis.min.js) usa `new e` e quebra
  // se outro script global (ex.: gsap.min.js) sobrescrever `window.e`. Armadilha documentada no acervo.
  const lenis = !reduceMotion ? new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.95 }) : null;

  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  /* Âncoras com easing (Lenis quando existe; nativo caso contrário) */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { duration: 1.35, easing: (t) => 1 - Math.pow(1 - t, 4) });
      else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    });
  });

  /* Nav ganha fundo após 40px (Lenis + scroll nativo) */
  const nav = document.getElementById('nav');
  const setNav = (y) => nav && nav.classList.toggle('is-scrolled', y > 40);
  if (lenis) lenis.on('scroll', (e) => setNav(e.scroll));
  window.addEventListener('scroll', () => setNav(window.scrollY), { passive: true });
  setNav(window.scrollY);

  if (reduceMotion) return; // Daqui para baixo é tudo coreografia

  /* Coreografia da câmera no hero (scrub) */
  if (gl) {
    const s = gl.state;
    gsap.timeline({
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 1 },
    })
      .to(s, { camZ: () => s.baseZ + 2.4, objY: () => s.baseY + 1.35, objX: () => s.baseX - 1.9, ease: 'none' }, 0)
      .to(s, { scrollRot: 1.25, scrollTilt: 0.38, ease: 'none' }, 0);
  }

  /* Barra de progresso do processo */
  const meter = document.getElementById('process-meter');
  if (meter) {
    gsap.to(meter, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { trigger: '.processo', start: 'top 70%', end: 'bottom 75%', scrub: 0.6 },
    });
  }

  /* Revelações por seção (entrada única, y + opacidade) */
  gsap.utils.toArray('[data-reveal]').forEach((el) => {
    gsap.from(el, {
      y: 36,
      autoAlpha: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  });

  /* Títulos com máscara por linha (SplitText + autoSplit) */
  if (window.SplitText) {
    gsap.utils.toArray('[data-split]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 115,
            duration: 1.15,
            stagger: 0.085,
            ease: 'expo.out',
            scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          });
        },
      });
    });
  }

  /* Brilho que segue o ponteiro nos cards (só em dispositivos com hover) */
  if (hasHover) {
    document.querySelectorAll('.card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      }, { passive: true });
    });
  }
}

/* --------------------------------------------------------------------------
   4. Boot
   -------------------------------------------------------------------------- */
async function boot() {
  // 1) WebGL primeiro (para o quadro estático existir antes de revelar)
  let gl = null;
  try {
    gl = initGL();
  } catch (err) {
    console.warn('[VETOR] WebGL indisponível, usando pôster CSS.', err);
    gl = null;
  }

  const hud = document.getElementById('hud-mode');
  const hint = document.querySelector('.hero__hint');
  if (gl) {
    root.classList.add('gl-ready');
    if (hud) hud.textContent = reduceMotion ? 'GLSL · QUADRO FIXO' : 'GLSL · ATIVO';
    if (reduceMotion && hint) hint.textContent = 'Movimento reduzido: cena estática';
  } else {
    root.classList.add('no-webgl');
    if (hud) hud.textContent = 'PÔSTER · CSS';
    if (hint) hint.textContent = 'WebGL indisponível: fallback em CSS';
  }

  initMotion(gl);

  // 2) Fontes carregadas antes de dividir o título (evita reflow do SplitText)
  try {
    if (document.fonts && document.fonts.ready) await document.fonts.ready;
  } catch (_) { /* segue */ }

  // 3) Loader + revelação do hero
  await playIntro();

  // 4) Qualquer resize posterior avisa o ScrollTrigger
  window.addEventListener('load', () => ScrollTrigger.refresh());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());

  // Expõe para depuração/QA (não usado em produção)
  window.__VETOR__ = { gl, reduceMotion, hasGSAP };
}

boot();
