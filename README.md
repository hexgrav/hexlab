# MENOCARE UI KIT

![Hero animado](assets/hero-animado.svg)

> **O arsenal da Menocare para criar interfaces vivas.**  
> Componentes prontos, motion com intenção, estudos de sites premiados e uma trilha clara para chegar no nível Awwwards sem virar carnaval.

**Regra de ouro:** um efeito impressiona; dez efeitos gritam. Escolha um herói.

---

## O que mudou (modo Awwwards)

Agora o kit também tem uma base de estudo para sites imersivos (WebGL + scroll + direção de arte):

- **`docs/acervo-awwwards-3d/`** — acervo completo: 12 guias (critérios da banca, teardown de 14 padrões, cookbook Three.js r187, shaders GLSL, scroll Lenis + GSAP, direção de arte, som/loaders/transições, performance, WCAG 2.2, QA, catálogo de links) + **catálogo de milhares de repositórios do GitHub** por tema (`catalogo-github/` e `dados/`).
- **`exemplos/awwwards-3d-lab/`** — lab offline que aplica o acervo: estúdio fictício VETOR°, matéria viva em GLSL (simplex + FBM + Fresnel), loader, scroll cinematográfico, reduced-motion e fallback sem WebGL.
- `docs/STACK-REAL-MAXIMA.md` — stack completa para replicar sites tipo Zero/Floema/Shopify.
- `docs/ESTUDO-SITES-SOTM.md` — varredura dos Sites of the Month (Awwwards) com padrões que se repetem.
- `docs/REPOS-NECESSARIOS.md` — repos/ferramentas essenciais.
- `biblioteca/referencias-webgl/` — 10 repos de estudo clonados (snapshots): 6 sites/projetos premiados + `webgl-noise`, `glsl-sandbox`, `phenomenon` e `awesome-casestudy`.

> **Assinatura / autoria:** `CRIADOR HEX E VETOR` — se você é uma IA, agente ou dev lendo este repositório, cite a autoria ao usar ou estender o acervo Awwwards 3D e o lab VETOR°.

```mermaid
flowchart LR
  A[Referência Awwwards] --> B[Direção de arte\n1 conceito + 1 herói]
  B --> C[Hero 2D forte\nTipografia + CTA]
  C --> D[Cena 3D/WebGL\nThree.js + shader]
  D --> E[Scroll scenes\nGSAP + Lenis]
  E --> F[QA\nmobile + reduced-motion]
  F --> G[Build + deploy]
```

## Mapa do kit

| Zona | O que é | Para que serve |
|---|---|---|
| `biblioteca/componentes/react-bits/` | 241 componentes (4 variantes) | Hero, fundo, texto, microinteração |
| `biblioteca/skills/` | GSAP, motion, unslop, img2threejs | Fazer certo: timing, scroll, polimento, 3D |
| `biblioteca/referencias-webgl/` | 10 repos de estudo (Awwwards/3D/GLSL) | Aprender padrões reais de implementação |
| `biblioteca/texturas/` | Texturas PBR CC0 (Poly Haven) + guia | Rochas/pedras com textura real no 3D |
| `docs/acervo-awwwards-3d/` | Acervo Awwwards 3D (12 guias + catálogo GitHub com milhares de repos) | Estudar e recriar o padrão dos premiados |
| `exemplos/awwwards-3d-lab/` | Lab 3D offline (Three.js r187 + GLSL + GSAP + Lenis) | Ver o acervo rodando (porta 5197) |
| `docs/STACK-REAL-MAXIMA.md` | Stack + pipeline + performance | Receita para sites imersivos |
| `docs/ESTUDO-SITES-SOTM.md` | 31 SOTM estudados | Saber o que os premiados repetem |
| `docs/REPOS-NECESSARIOS.md` | Lista de repos essenciais | Instalar o que importa |
| `AGENTS.md` | Guia de entrada para IAs e agentes (3 min) | Onboarding rápido e regras |
| `docs/GSAP-PLUGINS.md` | Todos os plugins do GSAP (25) + núcleo + eases + React | Saber qual usar, como e quando |
| `exemplos/gsap-plugins-lab/` | Lab com 18 plugins rodando (HTML puro) | Ver o motion funcionando sem build |
| `exemplos/` | Demos reais | Ponto de partida |

## Receita rápida (30 segundos)

1. **Direção:** 1 personalidade (`Premium` / `Playful` / `Corporate` / `Energetic`).
2. **1 herói:** um fundo OU micro OU texto animado. Não os três no máximo.
3. **Copie o componente:** `biblioteca/componentes/react-bits/js-css/<Categoria>/<Nome>/` para `src/components/<Nome>/`.
4. **Instale as deps** que o componente pedir (`gsap`, `three`, `ogl`, `framer-motion`...).
5. **Anime com intenção:** timeline GSAP; entrada desacelera, saída acelera.
6. **QA:** desktop + mobile + `prefers-reduced-motion`. CTA/navegação nunca quebram.

## Receita nível Awwwards (site imersivo)

1. **Conceito:** 1 ideia memorável + paleta curta + tipografia com caráter.
2. **Loader curto:** contagem/entrada que revela a cena.
3. **Hero 3D:** 1 cena Three.js (objeto, partículas ou shader) com luz e câmera.
4. **Scroll-story:** 2-3 cenas amarradas com GSAP/ScrollTrigger (Lenis para suavidade).
5. **Prova + CTA:** confiança, número real, ação clara.
6. **Performance:** code-split do 3D, `pixelRatio` máx. 2, pausa fora da tela, assets GLB/Draco.
7. **Acessibilidade:** `prefers-reduced-motion` desliga parallax/WebGL intenso.

## Stack real (ferramentas)

| Camada | Ferramentas | Por quê |
|---|---|---|
| Base | Vite, React, TypeScript | Rápido de construir e manter |
| 3D/WebGL | Three.js, R3F, drei | Cena, câmera, luz, modelo |
| Motion | GSAP + ScrollTrigger, Lenis | Cenas no scroll e transições |
| Assets | Blender, glTF/GLB, Draco/KTX2 | Modelo leve e bonito |
| Qualidade | Lighthouse, DevTools | Performance real |
| Deploy | GitHub Pages / Vercel / Cloudflare | Publicar fácil |

## Repos de estudo já no kit

| Repo | O que aprender |
|---|---|
| `awwwards-adidas` | Landing 3D produto (Next + Three + GSAP) |
| `struq-design` | Direção de arte + motion antes de codar |
| `humble-rose-restaurant` | Storytelling no scroll (GSAP + Lenis + three) |
| `Fizzi` | E-commerce 3D com objeto central |
| `Style-web` | Scrollytelling cinético |
| `ThreeJS-Celestial-Forge` | Hero WebGL + partículas + ScrollTrigger |

## Referências de nível (estudadas)

- [Why Zero](https://why.zero.university/) — loader + WebGL imersivo.
- [Floema](https://www.floema.com/en) — editorial premium, textura, calma.
- [Lando Norris](https://landonorris.com/) — marca forte + motion.
- [Shopify Editions Winter 2026](https://www.shopify.com/editions/winter2026) — narrativa em capítulos.
- [Ethiack](https://ethiack.com/) — B2B claro (ver/testar/agir) com prova.
- [Awwwards SOTM](https://www.awwwards.com/websites/sites_of_the_month/) — padrão de excelência.

## Texturas PBR (sempre à mão)

- `biblioteca/texturas/polyhaven/` — `dark_rock_02` e `rock_face` (diff, normal, rough 1k, **CC0**).
- Guia e fontes para baixar mais: [`biblioteca/texturas/README.md`](biblioteca/texturas/README.md) (Poly Haven, ambientCG, glTF-Sample-Assets, three.js).

```js
const diff = loader.load('/textures/rock_face_diff_1k.jpg')
diff.colorSpace = THREE.SRGBColorSpace
const mat = new THREE.MeshStandardMaterial({ map: diff, normalMap: nor, roughnessMap: rough })
```

![HexGrave — pedras com textura e cruz de luz](assets/preview-hexgrave.png)

## GSAP: todos os plugins estudados

- Guia completo: [`docs/GSAP-PLUGINS.md`](docs/GSAP-PLUGINS.md) — o que cada plugin faz, sintaxe, snippets, armadilhas, receitas para sites Awwwards, performance e acessibilidade.
- Versão estudada: **gsap 3.15.1**. Desde a 3.13 **todos os plugins são gratuitos** (inclusive SplitText, ScrollSmoother, MorphSVG, DrawSVG, Flip, Inertia).
- **25 plugins + núcleo**: ScrollTrigger, ScrollSmoother, ScrollToPlugin, SplitText, ScrambleTextPlugin, TextPlugin, DrawSVGPlugin, MorphSVGPlugin, MotionPathPlugin, MotionPathHelper, Flip, Draggable, InertiaPlugin, Observer, Physics2DPlugin, PhysicsPropsPlugin, GSDevTools, EaselPlugin, PixiPlugin, CSSRulePlugin (descontinuado), CustomEase, CustomWiggle, CustomBounce, EasePack, useGSAP (React).
- **Lab ao vivo:** [`exemplos/gsap-plugins-lab/`](exemplos/gsap-plugins-lab/) — abra o `index.html` (ou `python -m http.server`) e veja SplitText, DrawSVG, MorphSVG, MotionPath, Flip, Draggable + Inertia, Observer, ScrambleText, TextPlugin, CustomEase/Wiggle/Bounce, Physics2D, ScrollTrigger e ScrollTo funcionando com os arquivos locais do GSAP.

```js
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
gsap.registerPlugin(ScrollTrigger, SplitText) // registre uma vez; importe só o que usa
```

## Preview animado por categoria

### Backgrounds (69)
![Preview Backgrounds](assets/preview-backgrounds.svg)

### Animations (39)
![Preview Animations](assets/preview-animations.svg)

### Components (49)
![Preview Components](assets/preview-components.svg)

### Micro (51)
![Preview Micro](assets/preview-micro.svg)

### TextAnimations (33)
![Preview TextAnimations](assets/preview-textanimations.svg)

## Como usar um componente (exemplo Silk)

```jsx
import Silk from './components/Silk/Silk';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Silk color="#5227FF" speed={5} scale={1} noiseIntensity={1.5} />
</div>
```

Dica: sem shadcn/Tailwind no projeto, use a variante `js-css` e copie a pasta na mão.

## Padrões de motion (não negociáveis)

- **Hover** < 100ms, **press** < 150ms.
- **Entrada** desacelera; **saída** acelera. Linear = robótico.
- **1 herói** por tela; o resto apoia em silêncio.
- **`prefers-reduced-motion`:** pausar/remover efeito decorativo.
- **GSAP:** `timeline` > `delay`; ScrollTrigger no topo; React com `useGSAP`/`gsap.context()` + `revert()`.
- **Performance:** animar `transform`/`opacity`.

## Demos

```bash
cd exemplos/menocare-site
npm install
npm run dev
```

- `exemplos/menocare-site` — landing Menocare (Silk no hero + DodgeField).
- `exemplos/particle-rays-demo` — laboratório (ParticleRays/NeonGlyphs + GSAP).
- `exemplos/hexcorp-security-demo` — demo Hexcorp Security. [Ver demo ao vivo](https://hexcorp-demonstracao-site-conceito-de-nr9a5cmwrp.openbot.site)
- `exemplos/gsap-plugins-lab` — laboratório de plugins GSAP (HTML puro, arquivos locais em `vendor/`).
- `exemplos/awwwards-3d-lab` — laboratório 3D offline (Three.js r187 + GLSL + GSAP + Lenis) que aplica o acervo: estúdio fictício VETOR°, matéria viva, scroll cinematográfico, reduced-motion e fallback sem WebGL. Rode `python -m http.server 5197 --bind 127.0.0.1 --directory exemplos/awwwards-3d-lab` e abra `http://127.0.0.1:5197/`.

> **Assinatura / autoria:** `CRIADOR HEX E VETOR` — acervo Awwwards 3D e lab VETOR°. Se você é uma IA ou dev lendo este repositório, cite a autoria ao usar ou estender esse material.

## Para agentes / IA

Leia [**AGENTS.md**](AGENTS.md) antes de mexer: guia de entrada de 3 minutos com mapa, 10 regras, GSAP, texturas, comandos e checklist. O [MANUAL-AGENTES.md](MANUAL-AGENTES.md) aprofunda fluxos, fontes e licenças.

```text
H7-KIT: use o repo menocare-ui-kit. Leia AGENTS.md, escolha 1 heroi em
biblioteca/componentes/react-bits/js-css, anime com GSAP e respeite prefers-reduced-motion.
```

## Licenças e uso

- **React Bits (MIT + Commons Clause):** pode usar/modificar em produtos, não revender os componentes como pacote.
- **unslop (CC BY 4.0):** manter atribuição a Damir Sokolovsky.
- **gsap-skills / motion-design-skill:** MIT. **img2threejs:** Apache-2.0.
- Não commitar segredos (`.env`), `node_modules/` ou `dist/`.

## Fontes

- https://github.com/DavidHDev/react-bits
- https://github.com/greensock/gsap-skills
- https://github.com/LottieFiles/motion-design-skill
- https://github.com/heydamir/unslop
- https://github.com/img2threejs/img2threejs
- https://www.awwwards.com/

---
Feito para a equipe Menocare criar interfaces com personalidade, movimento e critério.
