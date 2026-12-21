# Referências WebGL / Awwwards (estudo)

Repos clonados para estudo interno (sem `.git`, snapshot de referência). Usar para aprender padrões de motion, WebGL, scroll e direção de arte — **não copiar código/texto/marca**.

| Repo | O que estudar | Stack |
|---|---|---|
| `awwwards-adidas` (Ali-Sanati) | Landing 3D produto, cena herói, transições | Next.js, Three.js, GSAP |
| `struq-design` (struqapp) | Skill de direção de arte + motion antes de codar | GSAP, Lenis, WebGL |
| `humble-rose-restaurant` (Aiwe83) | Storytelling no scroll, estética premium | GSAP, Lenis, SplitType, three.js |
| `Fizzi` (wistant) | E-commerce 3D animado, produto central | Three.js, animação |
| `Style-web` (misbahuddin8459-create) | Scrollytelling cinético, tipografia forte | GSAP/scroll |
| `ThreeJS-Celestial-Forge` (Alt5ConCre) | Hero WebGL, partículas, clip-path, Lenis | Vite, Three.js, GSAP, Lenis |
| `webgl-noise` (ashima) | Rotinas de ruído procedural (simplex/cellular) compatíveis com WebGL — base do `snoise` do lab VETOR° | GLSL, MIT |
| `glsl-sandbox` (mrdoob) | Editor e galeria de fragment shaders; como estruturar shaders interativos | GLSL, JS, MIT |
| `phenomenon` (vaneenige) | API WebGL mínima (~2 kB) para efeitos leves sem engine | JS, MIT |
| `awesome-casestudy` (luruke) | Lista curada de *case studies* técnicos de WebGL e desenvolvimento criativo | Markdown (só leitura) |

> **Assinatura / autoria do acervo:** `CRIADOR HEX E VETOR`. Os repos acima mantêm suas licenças originais; são snapshots sem `.git` para estudo.

## Sites referência (nível alvo)
- https://why.zero.university/ — loader numérico + WebGL/canvas imersivo, gradiente vivo, tipografia gigante.
- https://learnwithzero.com/ — produto limpo, motion contido, narrativa clara.
- https://floema.com/ — produto premium, scroll storytelling, 3D/WebGL editorial.
- https://www.shopify.com/editions/winter2026 — edição editorial, cenas/scroll, direção de arte forte.
- https://landonorris.com/ — personalidade de marca, motion ousado, microinterações, 3D/helmet showcase.
- https://ethiack.com/ — estrutura B2B clara (ver/testar/agir), prova + CTA forte.

## Bases essenciais (não clonadas por tamanho; estudar docs)
- Three.js: https://github.com/mrdoob/three.js (motor WebGL)
- React Three Fiber: https://github.com/pmndrs/react-three-fiber (Three.js declarativo)
- Drei: https://github.com/pmndrs/drei (helpers R3F)
- GSAP: https://github.com/greensock/GSAP (timelines/ScrollTrigger)
- Lenis: https://github.com/darkroomengineering/lenis (scroll suave)
- glTF pipeline: https://github.com/CesiumGS/gltf-pipeline / Draco / KTX2

## O que extrair de cada estudo
- Estrutura de cena (câmera, luz, material, pós-processo)
- Como o scroll controla a timeline (scrub/pin)
- Como carregam assets (loader, progress, fallback)
- Como mantêm performance (pixel ratio, pause offscreen, mobile)
- Como tratam reduced-motion e acessibilidade
