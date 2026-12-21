# Stack real máxima — sites imersivos (Zero/Floema/Shopify Editions)

Objetivo: produzir sites com sensação "estúdio 3D", não template. Regra: **1 momento herói forte + execução impecável** vale mais que 10 efeitos médios.

## 1) Núcleo web
- **Vite + React (ou Vanilla)**: bundler rápido, HMR, code-split.
- **TypeScript** quando crescer (tipar cenas/props).
- **Semântica/SEO**: headings reais, meta/OG, sitemap quando multi-página.

## 2) 3D / WebGL
- **Three.js**: cena, câmera, luzes, geometrias, materiais, render loop.
- **React Three Fiber + drei** (opção React): cena declarativa, helpers (useGLTF, Environment, ScrollControls).
- **Shaders GLSL**: gradiente vivo, noise, distorção, fresnel, partículas custom.
- **Pós-processo** (com parcimônia): bloom leve, grain, vignette (pmndrs/postprocessing).

## 3) Assets 3D (pipeline)
- **Blender**: modelar low/medium poly → UV → bake de textura/luz → export **glTF/GLB**.
- **Otimização**: Draco (malha), KTX2/Basis (textura), imagens WebP/AVIF, HDRI para luz.
- **Regra**: 1 modelo herói bem feito > vários pesados. Sempre versão mobile/fallback.

## 4) Motion / scroll
- **GSAP + ScrollTrigger**: timelines, pin/scrub, reveals por cena.
- **Lenis**: scroll suave (desligar no reduced-motion).
- **CSS**: microinterações simples (hover/focus/press) — CSS antes de JS.
- **Regra**: 1 motor de scroll; saída mais rápida que entrada; stagger só em entrada.

## 5) Direção de arte (antes do código)
- 1 conceito memorável, 1 paleta restrita (3-5 cores), 1 fonte display + 1 corpo.
- Storyboard: loader → hero → cena 1/2/3 → prova → CTA.
- Referências: Awwwards, Zero, Floema, Shopify Editions (estrutura/cenas, não cópia).

## 6) Performance (obrigatório)
- 1 `requestAnimationFrame`; pausar quando fora da tela/tab oculta.
- `renderer.setPixelRatio(Math.min(devicePixelRatio, 2))`.
- Lazy-load / dynamic import do Three.js (code-split).
- Medir: Lighthouse, 4G/mobile, queda de FPS.

## 7) Acessibilidade
- `prefers-reduced-motion`: sem parallax/scrub intenso; mostrar estado final.
- Contraste, foco visível, teclado, texto real (não texto em imagem).
- CTA e leitura nunca sacrificados pelo efeito.

## 8) Deploy
- `npm run build` (Vite) → Cloudflare/Vercel/GitHub Pages.
- Cache longo para GLB/texturas versionadas; gzip/brotli.
- Teste real mobile + desktop.

## Receita prática (projeto)
1. Definir conceito + storyboard + paleta/fonte.
2. Montar hero 2D sólido (tipografia/layout).
3. Adicionar 1 cena Three.js (modelo/partículas/shader) + loader.
4. Amarrar scroll com GSAP (2-3 cenas).
5. Otimizar (split, assets, reduced-motion).
6. Build + preview + revisão.
