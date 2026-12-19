# MENOCARΞ UI KIT

```text
        .                         *        .            .          *
   *           .      ╭──────────────────────────────────────╮    .
        .            │   M E N O C A R E   ·   U I   K I T  │         *
   .        *        │                                      │  .
                     │   componentes que brilham no escuro  │
  *    .      .      │   motion com intenção · 3D com prova │      .
        .            │   interfaces que respiram            │   *
                     ╰──────────────────────────────────────╯
     .        *                .        .            *         .
          .        ╱╲      *        ╱╲
      *           ╱  ╲  .        ╱  ╲      .        ╭─────╮
                 ╱ UI ╲_________╱ 3D ╲            │ CTA │  <- sempre estável
    .     *     ╱──────╲ motion ╱──────╲    *      ╰─────╯
               ╱ react  ╲      ╱ gsap   ╲      .
        .     ╱  bits    ╲____╱  skill   ╲  *        .
   *         ╱____________╲  ╱____________╲
        .          ╲        ╲╱        ╱      .    *
                    ╲   playbook    ╱     *
         .           ╲____________╱              .
```

> **O que é isso?** Um arsenal interno para criar sites e interfaces que parecem vivos — sem virar carnaval.  
> Aqui mora o código, o gosto e o manual: componentes prontos, princípios de motion, truques de GSAP, fluxo de 3D por imagem e demos reais.  
> **Regra de ouro:** um efeito impressiona; dez efeitos gritam. Escolha um herói.

## Manifesto (nível: surto controlado)

```text
  ┌─────────────────────────────────────────────────────────────┐
  │  "Não é sobre animar tudo.                                  │
  │   É sobre fazer a tela parecer que sabe o que está fazendo."│
  └─────────────────────────────────────────────────────────────┘
```

- Um botão que respira vale mais que dez banners gritando.
- O fundo sussurra; o conteúdo fala; o CTA não pisca — ele chama.
- Cada pixel tem função. Cada animação tem motivo. Cada página tem um batimento.
- Se parece “template genérico de IA”, volta pro forno.
- Se o usuário pediu menos movimento, o movimento respeita.

---

## Mapa do kit (1 olhar)

```mermaid
flowchart LR
  A[Brief / Referência] --> B{Escolha o herói}
  B --> C[Background sutil\nReact Bits]
  B --> D[Microinteração\nReact Bits]
  B --> E[Texto com presença\nReact Bits]
  C --> F[Motion com intenção\nGSAP + Motion Skill]
  D --> F
  E --> F
  F --> G[Polimento\nunslop]
  G --> H{QA}
  H -->|desktop/mobile/reduced-motion| I[Ship]
  B -. só se precisar .-> J[3D por imagem\nimg2threejs]
  J --> F
```

## O que tem dentro

| Zona | O que é | Tamanho/escopo | Licença |
|---|---|---:|---|
| `react-bits/` | 241 componentes prontos (React) em 4 variantes | 241 × 4 = 964 pastas | MIT + Commons Clause (ver `react-bits/LICENSE.md`) |
| `gsap-skills/` | Padrões de GSAP/ScrollTrigger/React | skill | MIT |
| `motion-design-skill/` | Princípios de timing, easing, camadas, acessibilidade | skill | MIT |
| `unslop/` | Fluxo para tirar cara genérica de UI | skill | CC BY 4.0 (atribuição: Damir Sokolovsky) |
| `img2threejs/` | Imagem -> Three.js procedural/editável (spec + passes) | toolkit | Apache-2.0 |
| `starter-demos/` | Demos reais para copiar padrão | 2 projetos | ver fontes dos componentes usados |
| `MANUAL-AGENTES.md` | Manual rápido para agentes/IA entender tudo | 1 arquivo | interno |

### React Bits — constelação de componentes

```text
react-bits/
  js-css/        <- JSX + CSS        (mais fácil de copiar)
  ts-css/        <- TSX + CSS
  js-tailwind/   <- JSX + Tailwind
  ts-tailwind/   <- TSX + Tailwind

Cada variante contém:
  Animations/      39  (Magnet, ClickSpark, PixelTrail, StarBorder...)
  Backgrounds/     69  (Silk, Aurora, Particles, DarkVeil...)
  Components/      49  (Dock, Carousel, TiltedCard, SpotlightCard...)
  Micro/           51  (DodgeField, Bobble, TiltedPill...)
  TextAnimations/  33  (SplitText, BlurText, DecryptedText...)
```

## Receita rápida (30 segundos)

1. **Direção**: escolha 1 personalidade — `Premium` / `Playful` / `Corporate` / `Energetic`.
2. **1 herói**: um fundo sutil OU uma microinteração OU um texto animado. Não os três no máximo.
3. **Copie o componente**: `react-bits/js-css/<Categoria>/<Nome>/` -> `src/components/<Nome>/`.
4. **Instale deps** que o componente pedir (ex.: `gsap`, `three`, `ogl`, `framer-motion`).
5. **Anime com intenção**: timeline GSAP, entrada desacelera / saída acelera.
6. **QA**: desktop + mobile + `prefers-reduced-motion`. CTA/navegação nunca quebram.

## Como usar um componente (exemplo)

```bash
# 1) copie a pasta (ex.: Silk, variante JS+CSS)
# de: react-bits/js-css/Backgrounds/Silk/
# para: seu-projeto/src/components/Silk/

# 2) importe
```

```jsx
import Silk from './components/Silk/Silk';

<div style={{ width: '100%', height: '600px', position: 'relative' }}>
  <Silk color="#5227FF" speed={5} scale={1} noiseIntensity={1.5} />
</div>
```

> Dica: se o projeto não usa shadcn/Tailwind, use a variante `js-css` e ajuste imports/estilos.

## Padrões de motion (não negociáveis)

- **Hover** < 100ms, **press** < 150ms. Feedback rápido.
- **Entrada** desacelera; **saída** acelera. Linear = robótico.
- **1 herói** por tela. O resto apoia em silêncio.
- **`prefers-reduced-motion`**: pausar/remover efeito decorativo.
- **GSAP**: `timeline` > `delay`; ScrollTrigger no topo; no React `useGSAP`/`gsap.context()` + `revert()`.
- **Performance**: animar `transform`/`opacity`; evitar layout thrash.

## Demos

- `starter-demos/menocare-site` — landing Menocare com Silk (hero) + DodgeField (microinteração) + direção visual suave.
- `starter-demos/particle-rays-demo` — laboratório com ParticleRays/NeonGlyphs + seções com GSAP.

```bash
cd starter-demos/menocare-site
npm install
npm run dev
```

## Para agentes / IA

Leia **[MANUAL-AGENTES.md](./MANUAL-AGENTES.md)** antes de mexer. Ele diz onde cada coisa está, como escolher componente, como integrar, e o que nunca fazer.

## Licenças e uso (importante)

- Cada pasta mantém a licença original da fonte. **Leia antes de redistribuir.**
- **React Bits (MIT + Commons Clause):** pode usar/modificar em sites, apps e produtos (inclusive comercial). **Não pode vender ou redistribuir os componentes em si** como pacote/produto/biblioteca.
- **unslop (CC BY 4.0):** manter atribuição a Damir Sokolovsky.
- **gsap-skills / motion-design-skill:** MIT.
- **img2threejs:** Apache-2.0.
- Não commitar segredos (`.env`), `node_modules/` ou `dist/`.

## Fontes

- https://github.com/DavidHDev/react-bits
- https://github.com/greensock/gsap-skills
- https://github.com/LottieFiles/motion-design-skill
- https://github.com/heydamir/unslop
- https://github.com/img2threejs/img2threejs
- https://github.com/google-gemini/demolab (referência de skill de front-end)

---
Feito para a equipe Menocare criar interfaces com personalidade, movimento e critério.
